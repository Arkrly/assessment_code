// BaseNode.jsx
// Core node abstraction - renders any node from a config object
// ----------------------------------------------------------------

import { useState, useCallback, useMemo } from 'react';
import { Handle, Position } from 'reactflow';
import { useStore } from '../../store';
import { Trash2 } from 'lucide-react';
import styles from './BaseNode.module.css';

/**
 * BaseNode - A config-driven node component
 * 
 * @param {Object} props
 * @param {string} props.id - Node ID from ReactFlow
 * @param {Object} props.data - Node data from ReactFlow
 * @param {Object} props.config - Node configuration object
 * 
 * Config Schema:
 * {
 *   type: string,           // Node type identifier
 *   label: string,          // Display name
 *   icon: string,           // Optional emoji/icon
 *   handles: [{
 *     type: 'source' | 'target',
 *     position: 'left' | 'right' | 'top' | 'bottom',
 *     id: string,
 *     label?: string,
 *     style?: object
 *   }],
 *   fields: [{
 *     type: 'text' | 'select' | 'textarea',
 *     name: string,
 *     label: string,
 *     defaultValue: string | function,
 *     options?: string[]  // For select
 *   }],
 *   content?: string | ReactNode  // Static content
 * }
 */
export const BaseNode = ({ id, data, config }) => {
  const { updateNodeField, removeNode } = useStore((state) => ({
    updateNodeField: state.updateNodeField,
    removeNode: state.removeNode
  }));
  
  // Initialize field values from data or defaults
  const getDefaultValue = useCallback((field) => {
    if (data?.[field.name] !== undefined) {
      return data[field.name];
    }
    if (typeof field.defaultValue === 'function') {
      return field.defaultValue(id);
    }
    return field.defaultValue || '';
  }, [data, id]);

  // Track all field values in local state
  const [fieldValues, setFieldValues] = useState(() => {
    const initial = {};
    (config.fields || []).forEach((field) => {
      initial[field.name] = getDefaultValue(field);
    });
    return initial;
  });

  // Handle field changes
  const handleFieldChange = useCallback((fieldName, value) => {
    setFieldValues((prev) => ({ ...prev, [fieldName]: value }));
    updateNodeField(id, fieldName, value);
  }, [id, updateNodeField]);

  // Position mapping
  const positionMap = {
    left: Position.Left,
    right: Position.Right,
    top: Position.Top,
    bottom: Position.Bottom,
  };

  // Calculate handle positions for multiple handles on same side
  const handlesByPosition = useMemo(() => {
    const grouped = { left: [], right: [], top: [], bottom: [] };
    (config.handles || []).forEach((handle) => {
      grouped[handle.position]?.push(handle);
    });
    return grouped;
  }, [config.handles]);

  const getHandleStyle = (handle, index, total) => {
    const offset = ((index + 1) / (total + 1)) * 100;
    const baseStyle = handle.style || {};
    
    if (handle.position === 'left' || handle.position === 'right') {
      return { ...baseStyle, top: `${offset}%` };
    }
    return { ...baseStyle, left: `${offset}%` };
  };

  // Render a single field
  const renderField = (field) => {
    const value = fieldValues[field.name] || '';

    switch (field.type) {
      case 'text':
        return (
          <div key={field.name} className={styles.fieldGroup}>
            <label className={styles.fieldLabel}>{field.label}</label>
            <input
              type="text"
              className={styles.fieldInput}
              value={value}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
              placeholder={field.placeholder}
            />
          </div>
        );

      case 'select':
        return (
          <div key={field.name} className={styles.fieldGroup}>
            <label className={styles.fieldLabel}>{field.label}</label>
            <select
              className={styles.fieldSelect}
              value={value}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
            >
              {(field.options || []).map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        );

      case 'textarea':
        return (
          <div key={field.name} className={styles.fieldGroup}>
            <label className={styles.fieldLabel}>{field.label}</label>
            <textarea
              className={styles.fieldTextarea}
              value={value}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
              placeholder={field.placeholder}
              rows={field.rows || 3}
            />
          </div>
        );

      default:
        return null;
    }
  };

  const nodeStyle = useMemo(() => {
    if (!data?.style) return {};
    return {
      background: 'var(--color-bg-node)', // Glassmorphism base
      backdropFilter: 'blur(10px)',
      borderColor: data.style.border || 'rgba(188, 125, 255, 0.2)',
      boxShadow: data.style.border ? `0 0 20px ${data.style.border}40` : undefined
    };
  }, [data?.style]);

  const headerStyle = useMemo(() => {
    if (!data?.style) return {};
    return {
      background: data.style.gradient,
      borderBottom: `1px solid ${data.style.border}40`,
      color: data.style.textColor || '#FFFFFF'
    };
  }, [data?.style]);

  return (
    <div 
      className={styles.nodeContainer}
      style={nodeStyle}
    >
      {/* Render all handles */}
      {Object.entries(handlesByPosition).map(([position, handles]) =>
        handles.map((handle, index) => (
          <Handle
            key={handle.id}
            type={handle.type}
            position={positionMap[position]}
            id={`${id}-${handle.id}`}
            className={`${styles.handle} ${handle.type === 'source' ? styles.handleSource : ''}`}
            style={getHandleStyle(handle, index, handles.length)}
          />
        ))
      )}

      {/* Node Header */}
      <div className={styles.nodeHeader} style={headerStyle}>
        {config.icon && <span className={styles.nodeIcon}>{config.icon}</span>}
        <span className={styles.nodeLabel}>{config.label}</span>
        
        {/* Trash Button */}
        <div style={{ position: 'relative', marginLeft: 'auto', display: 'flex', gap: '4px' }}>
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
        {/* Render fields */}
        {(config.fields || []).map(renderField)}

        {/* Render static content */}
        {config.content && (
          <div className={styles.staticContent}>{config.content}</div>
        )}
      </div>
    </div>
  );
};

export default BaseNode;
