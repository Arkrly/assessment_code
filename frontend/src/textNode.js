// textNode.js
// Smart Text Node with auto-resize and dynamic variable handles
// ---------------------------------------------------------------

import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { Handle, Position } from 'reactflow';
import { useStore } from './store';
import { useDebounce } from './hooks/useDebounce';
import { Type, Trash2 } from 'lucide-react';
import styles from './nodes/BaseNode/BaseNode.module.css';

// Regex to match {{ variableName }} with valid JS identifiers
// Valid: letters, digits, underscore, $. Must start with letter, _, or $
const VARIABLE_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

/**
 * Extracts unique variable names from text
 * @param {string} text - Text to parse
 * @returns {string[]} - Array of unique variable names
 */
const extractVariables = (text) => {
  if (!text) return [];
  const matches = [...text.matchAll(VARIABLE_REGEX)];
  const variables = matches.map((m) => m[1]);
  // Return unique values while preserving order
  return [...new Set(variables)];
};

export const TextNode = ({ id, data }) => {
  const { updateNodeField, removeNode } = useStore((state) => ({
    updateNodeField: state.updateNodeField,
    removeNode: state.removeNode
  }));
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const measureRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 280, height: 150 });
  
  // Debounce text for variable extraction to prevent excessive re-renders
  const debouncedText = useDebounce(currText, 300);
  
  // Extract variables from debounced text
  const variables = useMemo(() => {
    return extractVariables(debouncedText);
  }, [debouncedText]);

  // Update store when text changes
  const handleTextChange = useCallback((e) => {
    const newText = e.target.value;
    setCurrText(newText);
    updateNodeField(id, 'text', newText);
  }, [id, updateNodeField]);

  // Auto-resize based on content
  useEffect(() => {
    if (measureRef.current) {
      const { scrollWidth, scrollHeight } = measureRef.current;
      setDimensions({
        width: Math.max(280, Math.min(500, scrollWidth + 48)),
        height: Math.max(150, Math.min(400, scrollHeight + 100))
      });
    }
  }, [currText]);

  // Update store with current variables for edge validation
  useEffect(() => {
    updateNodeField(id, 'variables', variables);
  }, [id, variables, updateNodeField]);

  return (
    <div 
      className={styles.nodeContainer}
      style={{ 
        width: dimensions.width,
        minHeight: dimensions.height,
        transition: 'width 0.2s ease, min-height 0.2s ease',
        background: data?.style ? 'var(--color-bg-node)' : undefined,
        backdropFilter: data?.style ? 'blur(10px)' : undefined,
        borderColor: data?.style?.border,
        boxShadow: data?.style?.border ? `0 0 20px ${data?.style?.border}40` : undefined
      }}
    >
      {/* Dynamic left-side handles for variables */}
      {variables.map((varName, index) => (
        <Handle
          key={`var-${varName}`}
          type="target"
          position={Position.Left}
          id={`${id}-var-${varName}`}
          className={styles.handle}
          style={{ 
            top: `${((index + 1) / (variables.length + 1)) * 100}%`,
          }}
        />
      ))}

      {/* Output handle on right */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        className={`${styles.handle} ${styles.handleSource}`}
        style={{ top: '50%' }}
      />

      {/* Node Header */}
      <div 
        className={styles.nodeHeader}
        style={{
          background: data?.style?.gradient,
          borderBottom: data?.style ? `1px solid ${data.style.border}40` : undefined,
          color: data?.style?.textColor || '#FFFFFF'
        }}
      >

        <span className={styles.nodeIcon}><Type /></span>
        <span className={styles.nodeLabel}>Text</span>
        {variables.length > 0 && (
          <span style={{ 
            fontSize: '11px',
            background: 'rgba(129, 237, 251, 0.2)',
            padding: '2px 8px',
            borderRadius: '10px',
            color: '#81EDFB',
            marginRight: '8px',
            marginLeft: 'auto'
          }}>
            {variables.length} var{variables.length > 1 ? 's' : ''}
          </span>
        )}
        
        {/* Settings/Color Button */}
        <div style={{ position: 'relative', marginLeft: variables.length > 0 ? '0' : 'auto', display: 'flex', gap: '4px' }}>
          <button 
            onClick={() => removeNode(id)}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'rgba(255,255,255,0.6)',
              cursor: 'pointer',
              fontSize: '14px',
              padding: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '6px',
              transition: 'all 0.2s',
            }}

          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Node Body */}
      <div className={styles.nodeBody}>
        {/* Variable labels on left side */}
        {variables.length > 0 && (
          <div style={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            gap: '4px',
            marginBottom: '8px'
          }}>
            {variables.map((varName) => (
              <span 
                key={varName}
                style={{
                  fontSize: '10px',
                  background: 'rgba(188, 125, 255, 0.2)',
                  color: '#BC7DFF',
                  padding: '2px 8px',
                  borderRadius: '4px',
                  fontFamily: 'monospace'
                }}
              >
                {varName}
              </span>
            ))}
          </div>
        )}

        {/* Text input area */}
        <div className={styles.fieldGroup}>
          <label className={styles.fieldLabel}>
            Text Content
            <span style={{ 
              marginLeft: '8px', 
              fontSize: '10px', 
              color: 'var(--color-text-muted)' 
            }}>
              Use {'{{varName}}'} for variables
            </span>
          </label>
          <textarea
            ref={measureRef}
            className={styles.fieldTextarea}
            value={currText}
            onChange={handleTextChange}
            placeholder="Enter text with {{variables}}..."
            style={{ 
              minHeight: '80px',
              resize: 'none',
              fontFamily: 'monospace',
              fontSize: '13px',
              lineHeight: '1.5'
            }}
          />
        </div>
      </div>

      {/* Hidden measure element for auto-resize */}
      <div
        ref={measureRef}
        style={{
          position: 'absolute',
          visibility: 'hidden',
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word',
          padding: '8px 12px',
          fontSize: '13px',
          fontFamily: 'monospace',
          maxWidth: '500px'
        }}
      >
        {currText}
      </div>
    </div>
  );
};

export default TextNode;
