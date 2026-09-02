import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { X, ZoomIn, ZoomOut, Check, RotateCcw } from 'lucide-react';

export const ImageCropperModal = ({ imageSrc, onCropComplete, onClose }) => {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';

  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const imageRef = useRef(null);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Load Image
  useEffect(() => {
    if (!imageSrc) return;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imageSrc;
    img.onload = () => {
      imageRef.current = img;
      setImageLoaded(true);
      setOffset({ x: 0, y: 0 });
      setZoom(1);
    };
  }, [imageSrc]);

  // Handle Drag / Pan
  const handleMouseDown = (e) => {
    e.preventDefault();
    setIsDragging(true);
    setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    setOffset({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Handle Touch Devices
  const handleTouchStart = (e) => {
    if (e.touches.length === 1) {
      setIsDragging(true);
      setDragStart({ x: e.touches[0].clientX - offset.x, y: e.touches[0].clientY - offset.y });
    }
  };

  const handleTouchMove = (e) => {
    if (isDragging && e.touches.length === 1) {
      setOffset({
        x: e.touches[0].clientX - dragStart.x,
        y: e.touches[0].clientY - dragStart.y,
      });
    }
  };

  // Generate Cropped Image Blob/Canvas
  const handleConfirmCrop = () => {
    if (!imageRef.current) return;
    const img = imageRef.current;

    // Create high-res target canvas
    const outputSize = 400; // 400x400 output
    const canvas = document.createElement('canvas');
    canvas.width = outputSize;
    canvas.height = outputSize;
    const ctx = canvas.getContext('2d');

    // Draw circular clip path
    ctx.beginPath();
    ctx.arc(outputSize / 2, outputSize / 2, outputSize / 2, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    // Fill background
    ctx.fillStyle = '#0a0d14';
    ctx.fillRect(0, 0, outputSize, outputSize);

    // Calculate crop drawing parameters
    const containerSize = 280; // Size of circle crop box in UI
    const scale = outputSize / containerSize;

    // Base dimensions fitting container
    const aspect = img.width / img.height;
    let drawW = containerSize;
    let drawH = containerSize;
    if (aspect > 1) {
      drawH = containerSize;
      drawW = containerSize * aspect;
    } else {
      drawW = containerSize;
      drawH = containerSize / aspect;
    }

    const scaledW = drawW * zoom * scale;
    const scaledH = drawH * zoom * scale;

    const centerX = outputSize / 2 + offset.x * scale;
    const centerY = outputSize / 2 + offset.y * scale;

    const drawX = centerX - scaledW / 2;
    const drawY = centerY - scaledH / 2;

    ctx.drawImage(img, drawX, drawY, scaledW, scaledH);

    canvas.toBlob((blob) => {
      if (blob) {
        const croppedFile = new File([blob], `cropped-profile-${Date.now()}.png`, { type: 'image/png' });
        onCropComplete(croppedFile, canvas.toDataURL('image/png'));
      }
    }, 'image/png');
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 99999999,
        background: 'rgba(3, 5, 10, 0.95)',
        backdropFilter: 'blur(16px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
      onMouseUp={handleMouseUp}
      onTouchEnd={handleMouseUp}
    >
      <div
        style={{
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-lg)',
          width: '100%',
          maxWidth: '480px',
          padding: '24px',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.8)',
          position: 'relative',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h4 style={{ fontSize: '1.15rem', fontWeight: 800 }}>
              {isAr ? 'تحديد الجزء الدائري للصورة' : 'Crop Circular Profile Image'}
            </h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
              {isAr ? 'حرك الصورة وكبّرها لضبط الوجه داخل الدائرة' : 'Drag and zoom to position image inside the circle'}
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'rgba(255,255,255,0.08)',
              border: 'none',
              color: 'var(--text-primary)',
              padding: '6px',
              borderRadius: '50%',
              cursor: 'pointer',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Cropper Box Viewport */}
        <div
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          style={{
            width: '280px',
            height: '280px',
            margin: '0 auto 24px auto',
            borderRadius: '50%',
            border: '3px solid var(--accent-cyan)',
            boxShadow: '0 0 0 9999px rgba(5, 7, 12, 0.75), 0 0 25px rgba(56, 189, 248, 0.4)',
            position: 'relative',
            overflow: 'hidden',
            cursor: isDragging ? 'grabbing' : 'grab',
            userSelect: 'none',
            background: '#090d16',
          }}
        >
          {imageLoaded && imageRef.current && (
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: `translate(-50%, -50%) translate(${offset.x}px, ${offset.y}px) scale(${zoom})`,
                transition: isDragging ? 'none' : 'transform 0.1s ease-out',
                transformOrigin: 'center center',
              }}
            >
              <img
                src={imageSrc}
                alt="Crop preview"
                draggable={false}
                style={{
                  maxHeight: '280px',
                  maxWidth: 'none',
                  pointerEvents: 'none',
                  userSelect: 'none',
                }}
              />
            </div>
          )}
        </div>

        {/* Zoom Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '24px', padding: '0 10px' }}>
          <ZoomOut size={18} color="var(--text-secondary)" />
          <input
            type="range"
            min="1"
            max="3"
            step="0.05"
            value={zoom}
            onChange={(e) => setZoom(parseFloat(e.target.value))}
            style={{
              flex: 1,
              accentColor: 'var(--accent-cyan)',
              cursor: 'pointer',
            }}
          />
          <ZoomIn size={18} color="var(--text-secondary)" />
          <button
            type="button"
            onClick={() => { setZoom(1); setOffset({ x: 0, y: 0 }); }}
            title={isAr ? 'إعادة ضبط' : 'Reset'}
            style={{
              background: 'var(--bg-glass)',
              border: '1px solid var(--border-color)',
              color: 'var(--text-secondary)',
              padding: '6px',
              borderRadius: 'var(--radius-sm)',
              cursor: 'pointer',
            }}
          >
            <RotateCcw size={16} />
          </button>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
          <button
            onClick={onClose}
            style={{
              padding: '10px 18px',
              borderRadius: 'var(--radius-md)',
              background: 'transparent',
              border: '1px solid var(--border-color)',
              color: 'var(--text-secondary)',
              fontWeight: 600,
              fontSize: '0.88rem',
              cursor: 'pointer',
            }}
          >
            {isAr ? 'إلغاء' : 'Cancel'}
          </button>

          <button
            onClick={handleConfirmCrop}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 22px',
              borderRadius: 'var(--radius-md)',
              background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-violet))',
              color: '#ffffff',
              border: 'none',
              fontWeight: 700,
              fontSize: '0.88rem',
              cursor: 'pointer',
              boxShadow: '0 4px 15px rgba(56, 189, 248, 0.3)',
            }}
          >
            <Check size={18} />
            <span>{isAr ? 'قص وتأكيد الصورة' : 'Crop & Confirm'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
