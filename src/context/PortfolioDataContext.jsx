import React, { createContext, useContext, useState, useEffect } from 'react';
import { portfolioData as initialData } from '../data/portfolioData';
import { supabase } from '../lib/supabaseClient';

const PortfolioDataContext = createContext();

// Strip Base64 image strings (>500 chars) before saving to Supabase
// to avoid payload-too-large errors
const sanitizeForDB = (obj) => {
  const str = JSON.stringify(obj);
  const cleaned = str.replace(/"data:image\/[^;]+;base64,[^"]{500,}"/g, '""');
  return JSON.parse(cleaned);
};

export const PortfolioDataProvider = ({ children }) => {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('osama_portfolio_data');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved portfolio data', e);
        return initialData;
      }
    }
    return initialData;
  });

  const [isLoading, setIsLoading] = useState(true);
  const [dbConnected, setDbConnected] = useState(false);

  // Fetch live portfolio data from Supabase on mount
  useEffect(() => {
    let isMounted = true;

    async function fetchSupabaseData() {
      try {
        const { data: dbRow, error } = await supabase
          .from('portfolio_data')
          .select('content')
          .eq('id', 'main')
          .maybeSingle();

        if (error) {
          console.warn('Supabase fetch notice (falling back to cache):', error.message);
        } else if (dbRow && dbRow.content) {
          if (isMounted) {
            setData(dbRow.content);
            setDbConnected(true);
            localStorage.setItem('osama_portfolio_data', JSON.stringify(dbRow.content));
          }
        } else {
          // Row doesn't exist yet, seed initial data
          await supabase.from('portfolio_data').upsert({
            id: 'main',
            content: initialData,
            updated_at: new Date().toISOString(),
          });
          if (isMounted) setDbConnected(true);
        }
      } catch (err) {
        console.error('Error connecting to Supabase:', err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    fetchSupabaseData();
    return () => {
      isMounted = false;
    };
  }, []);

  // Update data state and sync directly to Supabase & LocalStorage
  const updateData = async (newPartialData) => {
    let updatedData;
    if (typeof newPartialData === 'function') {
      setData((prev) => {
        updatedData = newPartialData(prev);
        return updatedData;
      });
    } else {
      updatedData = { ...data, ...newPartialData };
      setData(updatedData);
    }

    // Strip Base64 images before caching or sending to DB
    const dataForDB = sanitizeForDB(updatedData);

    try {
      localStorage.setItem('osama_portfolio_data', JSON.stringify(dataForDB));
    } catch (e) {
      console.warn('LocalStorage cache full, skipping local cache save:', e);
    }

    // 10-second timeout so save never hangs forever
    const savePromise = supabase.from('portfolio_data').upsert({
      id: 'main',
      content: dataForDB,
      updated_at: new Date().toISOString(),
    });

    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('TIMEOUT')), 10000)
    );

    try {
      const result = await Promise.race([savePromise, timeoutPromise]);
      const { error } = result;

      if (error) {
        console.error('Supabase save error:', error.message);
        throw new Error(error.message);
      }
      setDbConnected(true);
    } catch (err) {
      if (err.message === 'TIMEOUT') {
        throw new Error('انتهت مهلة الحفظ (10 ثوانٍ) — تحقق من RLS policies في Supabase');
      }
      throw err;
    }
  };

  // Reset to factory default data
  const resetToDefault = async () => {
    setData(initialData);
    localStorage.removeItem('osama_portfolio_data');

    try {
      await supabase.from('portfolio_data').upsert({
        id: 'main',
        content: initialData,
        updated_at: new Date().toISOString(),
      });
      setDbConnected(true);
    } catch (err) {
      console.error('Failed to reset Supabase DB to default:', err);
    }
  };

  // Export JSON backup file
  const exportDataJSON = () => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(data, null, 2)
    )}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonString);
    downloadAnchor.setAttribute('download', 'osama_portfolio_backup.json');
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Import JSON file
  const importDataJSON = (jsonObj) => {
    if (jsonObj && typeof jsonObj === 'object') {
      updateData(jsonObj);
    }
  };

  return (
    <PortfolioDataContext.Provider
      value={{
        portfolioData: data,
        updateData,
        resetToDefault,
        exportDataJSON,
        importDataJSON,
        isLoading,
        dbConnected,
      }}
    >
      {children}
    </PortfolioDataContext.Provider>
  );
};

export const usePortfolioData = () => useContext(PortfolioDataContext);
