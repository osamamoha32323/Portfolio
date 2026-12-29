import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { portfolioData as initialData } from '../data/portfolioData';
import { supabase } from '../lib/supabaseClient';
import { normalizePortfolioUrls } from '../utils/urlHelpers';

const PortfolioDataContext = createContext();

const STORAGE_KEY = 'osama_portfolio_data';

// Strip huge inline Base64 image strings (>500 chars) before saving to Supabase
// to avoid payload-too-large errors (images should be uploaded to Supabase Storage)
const sanitizeForDB = (obj) => {
  const str = JSON.stringify(obj);
  const cleaned = str.replace(/"data:image\/[^;]+;base64,[^"]{500,}"/g, '""');
  return JSON.parse(cleaned);
};

/**
 * Merges incoming DB/cache content with default schema values so newly added
 * fields (e.g. `about`, `education`, `processSteps`, `softSkills`) are always
 * present, while strictly preserving every user-edited value (including empty
 * strings like "" when the admin intentionally clears a social link).
 */
const mergeWithDefaults = (defaults, incoming) => {
  if (!incoming || typeof incoming !== 'object') {
    return normalizePortfolioUrls(defaults);
  }

  const merged = {
    ...defaults,
    ...incoming,
    personalInfo: {
      ...defaults.personalInfo,
      ...(incoming.personalInfo || {}),
    },
    about: {
      ...defaults.about,
      ...(incoming.about || {}),
    },
    education: {
      ...defaults.education,
      ...(incoming.education || {}),
    },
    softSkills: Array.isArray(incoming.softSkills) ? incoming.softSkills : defaults.softSkills,
    stats: Array.isArray(incoming.stats) ? incoming.stats : defaults.stats,
    techStackCategorized: Array.isArray(incoming.techStackCategorized)
      ? incoming.techStackCategorized
      : defaults.techStackCategorized,
    projects: Array.isArray(incoming.projects) ? incoming.projects : defaults.projects,
    processSteps:
      Array.isArray(incoming.processSteps) && incoming.processSteps.length > 0
        ? incoming.processSteps
        : defaults.processSteps,
    experienceMilestones: Array.isArray(incoming.experienceMilestones)
      ? incoming.experienceMilestones
      : defaults.experienceMilestones,
    realCertificates: Array.isArray(incoming.realCertificates)
      ? incoming.realCertificates
      : defaults.realCertificates,
  };

  return normalizePortfolioUrls(merged);
};

export const PortfolioDataProvider = ({ children }) => {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return mergeWithDefaults(initialData, JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved portfolio data:', e);
        return mergeWithDefaults(initialData, null);
      }
    }
    return mergeWithDefaults(initialData, null);
  });

  const dataRef = useRef(data);
  useEffect(() => {
    dataRef.current = data;
  }, [data]);

  const [isLoading, setIsLoading] = useState(true);
  const [dbConnected, setDbConnected] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState(null);
  const [dbError, setDbError] = useState('');

  const fetchSupabaseData = useCallback(async ({ silent = false } = {}) => {
    if (!silent) setIsLoading(true);
    try {
      const { data: dbRow, error } = await supabase
        .from('portfolio_data')
        .select('content, updated_at')
        .eq('id', 'main')
        .maybeSingle();

      if (error) {
        console.warn('Supabase fetch notice (falling back to cache):', error.message);
        setDbConnected(false);
        setDbError(error.message);
      } else if (dbRow && dbRow.content) {
        const merged = mergeWithDefaults(initialData, dbRow.content);
        dataRef.current = merged;
        setData(merged);
        setDbConnected(true);
        setDbError('');
        setLastSyncedAt(dbRow.updated_at || new Date().toISOString());
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
        } catch (storageErr) {
          console.warn('LocalStorage cache save skipped:', storageErr);
        }
      } else {
        // Row doesn't exist yet — seed initial data
        const normalizedInitial = mergeWithDefaults(initialData, null);
        const now = new Date().toISOString();
        const { error: seedError } = await supabase.from('portfolio_data').upsert({
          id: 'main',
          content: normalizedInitial,
          updated_at: now,
        });
        if (!seedError) {
          setDbConnected(true);
          setDbError('');
          setLastSyncedAt(now);
        } else {
          setDbConnected(false);
          setDbError(seedError.message);
        }
      }
    } catch (err) {
      console.error('Error connecting to Supabase:', err);
      setDbConnected(false);
      setDbError(err?.message || 'Connection error');
    } finally {
      if (!silent) setIsLoading(false);
    }
  }, []);

  // Fetch live portfolio data from Supabase on mount
  useEffect(() => {
    fetchSupabaseData();
  }, [fetchSupabaseData]);

  // Keep multiple open tabs (e.g., Admin tab + Portfolio tab) synced live
  useEffect(() => {
    const handleStorageChange = (event) => {
      if (event.key === STORAGE_KEY && event.newValue) {
        try {
          const parsed = mergeWithDefaults(initialData, JSON.parse(event.newValue));
          dataRef.current = parsed;
          setData(parsed);
        } catch (e) {
          console.warn('Failed to sync storage change:', e);
        }
      }
    };

    let lastVisibilityFetch = Date.now();
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && Date.now() - lastVisibilityFetch > 4000) {
        lastVisibilityFetch = Date.now();
        fetchSupabaseData({ silent: true });
      }
    };

    window.addEventListener('storage', handleStorageChange);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [fetchSupabaseData]);

  // Update state and persist directly to Supabase & LocalStorage
  const updateData = async (newPartialData) => {
    const current = dataRef.current;
    const rawUpdated =
      typeof newPartialData === 'function'
        ? newPartialData(current)
        : { ...current, ...newPartialData };

    const normalized = mergeWithDefaults(initialData, rawUpdated);
    const dataForDB = sanitizeForDB(normalized);
    const now = new Date().toISOString();

    // 10-second timeout so save never hangs forever
    const savePromise = supabase
      .from('portfolio_data')
      .upsert(
        {
          id: 'main',
          content: dataForDB,
          updated_at: now,
        },
        { onConflict: 'id' }
      )
      .select('id, updated_at')
      .single();

    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('TIMEOUT')), 10000)
    );

    try {
      const result = await Promise.race([savePromise, timeoutPromise]);
      const { data: savedRow, error } = result;

      if (error || !savedRow) {
        console.error('Supabase save error:', error?.message || 'No row returned');
        setDbConnected(false);
        setDbError(error?.message || 'Failed to confirm database save');
        throw new Error(error?.message || 'لم يتم تأكيد الحفظ في قاعدة البيانات');
      }

      dataRef.current = dataForDB;
      setData(dataForDB);
      setDbConnected(true);
      setDbError('');
      setLastSyncedAt(savedRow.updated_at || now);

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(dataForDB));
      } catch (e) {
        console.warn('LocalStorage cache full, skipping local cache save:', e);
      }

      return dataForDB;
    } catch (err) {
      if (err.message === 'TIMEOUT') {
        throw new Error('انتهت مهلة الحفظ (10 ثوانٍ) — تحقق من اتصال الإنترنت أو سياسات RLS في Supabase');
      }
      throw err;
    }
  };

  // Reset to factory default data
  const resetToDefault = async () => {
    const normalizedInitial = mergeWithDefaults(initialData, null);
    return updateData(normalizedInitial);
  };

  // Export JSON backup file
  const exportDataJSON = () => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(dataRef.current, null, 2)
    )}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonString);
    downloadAnchor.setAttribute('download', 'osama_portfolio_backup.json');
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Import JSON file
  const importDataJSON = async (jsonObj) => {
    if (jsonObj && typeof jsonObj === 'object') {
      return updateData(jsonObj);
    }
    throw new Error('Invalid JSON data');
  };

  return (
    <PortfolioDataContext.Provider
      value={{
        portfolioData: data,
        updateData,
        resetToDefault,
        exportDataJSON,
        importDataJSON,
        refreshFromDB: () => fetchSupabaseData({ silent: false }),
        isLoading,
        dbConnected,
        dbError,
        lastSyncedAt,
      }}
    >
      {children}
    </PortfolioDataContext.Provider>
  );
};

export const usePortfolioData = () => useContext(PortfolioDataContext);
