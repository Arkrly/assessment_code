import React, { useState } from 'react';
import { useReactFlow } from 'reactflow';
import { Plus, Minus, Maximize, Palette } from 'lucide-react';
import { useStore } from '../store';

const ControlButton = ({ onClick, icon, label, isActive }) => {
  const [isHovered, setIsHovered] = React.useState(false);
  
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      title={label}
      style={{
        background: isHovered ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
        border: 'none',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
        color: isActive ? '#BC7DFF' : 'var(--color-text-primary)',
        cursor: 'pointer',
        padding: '10px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.15s ease',
        width: '40px',
        height: '40px',
        outline: 'none',
        transform: isHovered ? 'scale(1.1)' : 'scale(1)',
      }}
    >
      {icon}
    </button>
  );
};

export const CustomControls = () => {
  const { zoomIn, zoomOut, fitView } = useReactFlow();
  const [showColorPicker, setShowColorPicker] = useState(false);
  const pickerRef = React.useRef(null);
  const buttonRef = React.useRef(null);
  
  const { canvasBackground, setCanvasBackground } = useStore((state) => ({
    canvasBackground: state.canvasBackground,
    setCanvasBackground: state.setCanvasBackground,
  }));

  // Close picker when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event) => {
      // Do nothing if clicking inside the picker OR the toggle button
      if (
        pickerRef.current && 
        !pickerRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setShowColorPicker(false);
      }
    };

    if (showColorPicker) {
      document.addEventListener('mousedown', handleClickOutside, true);
    }
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside, true);
    };
  }, [showColorPicker]);

  return (
    <div style={{
      position: 'absolute',
      bottom: '15px',
      left: '15px',
      zIndex: 5,
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--color-bg-elevated)',
      backdropFilter: 'blur(20px)',
      border: '1px solid var(--color-border-elevated)',
      borderRadius: '16px',
      overflow: 'visible',
      boxShadow: '0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)',
    }}>
      <ControlButton onClick={() => zoomIn({ duration: 300 })} icon={<Plus size={18} />} label="Zoom In" />
      <ControlButton onClick={() => zoomOut({ duration: 300 })} icon={<Minus size={18} />} label="Zoom Out" />
      
      <div style={{ height: '1px', width: '100%', background: 'rgba(255, 255, 255, 0.08)' }} />
      
      <ControlButton onClick={() => fitView({ duration: 300, padding: 0.2 })} icon={<Maximize size={16} />} label="Fit View" />
      
      <div style={{ height: '1px', width: '100%', background: 'rgba(255, 255, 255, 0.08)' }} />
      
      <div ref={buttonRef}>
        <ControlButton 
          onClick={(e) => {
             e.stopPropagation();
             setShowColorPicker(!showColorPicker);
          }} 
          icon={<Palette size={16} />} 
          label="Canvas Color"
          isActive={showColorPicker}
        />
      </div>
      
      {showColorPicker && (
        <div 
          ref={pickerRef}
          style={{
            position: 'absolute',
            left: 'calc(100% + 10px)',
            bottom: 0,
            background: 'rgba(26, 26, 26, 0.8)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(188, 125, 255, 0.2)',
            borderRadius: '12px',
            padding: '12px',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.6)',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            minWidth: '160px'
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <label style={{ 
              fontSize: '11px', 
              color: '#8B7DA8', 
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>
              Canvas Color
            </label>
            <button
              onClick={(e) => { e.stopPropagation(); setShowColorPicker(false); }}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#8B7DA8',
                cursor: 'pointer',
                fontSize: '16px',
                display: 'flex',
                alignItems: 'center',
                padding: 0
              }}
              title="Close"
            >
              ×
            </button>
          </div>
          
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <div style={{
              position: 'relative',
              width: '40px',
              height: '40px',
              borderRadius: '8px',
              overflow: 'hidden',
              border: '1px solid rgba(255,255,255,0.1)',
              flexShrink: 0
            }}>
              <input 
                type="color" 
                value={canvasBackground}
                onChange={(e) => setCanvasBackground(e.target.value)}
                style={{
                  position: 'absolute',
                  top: '-50%',
                  left: '-50%',
                  width: '200%',
                  height: '200%',
                  cursor: 'pointer',
                  border: 'none',
                  padding: 0,
                  margin: 0
                }}
              />
            </div>
            
            <input
              type="text"
              value={canvasBackground}
              onChange={(e) => {
                const value = e.target.value;
                setCanvasBackground(value);
              }}
              placeholder="#000000"
              style={{
                flex: 1,
                background: 'rgba(0,0,0,0.2)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '6px',
                padding: '8px 10px',
                color: '#fff',
                fontSize: '12px',
                fontFamily: 'monospace',
                outline: 'none',
                width: '100%'
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
