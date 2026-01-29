import { useState } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { Play, CheckCircle, AlertTriangle, X, Loader2 } from 'lucide-react';

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
});

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const backendUrl = window.location.hostname === 'localhost' 
        ? 'http://localhost:8000/pipelines/parse'
        : `http://${window.location.hostname}:8000/pipelines/parse`;

      const response = await fetch(backendUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err.message || 'Failed to parse pipeline');
    } finally {
      setLoading(false);
    }
  };

  const closeModal = () => {
    setResult(null);
    setError(null);
  };

  return (
    <>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        background: 'var(--color-bg-elevated)',
        backdropFilter: 'blur(12px)',
        borderTop: '1px solid var(--color-border-elevated)'
      }}>
        <button
          type="button"
          onClick={handleSubmit}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          disabled={loading}
          style={{
            padding: '12px 32px',
            fontSize: '14px',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            fontFamily: 'Inter, sans-serif',
            color: loading ? 'rgba(255,255,255,0.5)' : (isHovered ? '#FFFFFF' : '#BC7DFF'),
            background: loading 
              ? 'rgba(188, 125, 255, 0.1)' 
              : (isHovered ? '#BC7DFF' : 'transparent'),
            border: loading ? '1px solid rgba(188, 125, 255, 0.1)' : '1px solid #BC7DFF',
            borderRadius: '12px',
            cursor: loading ? 'not-allowed' : 'pointer',
            boxShadow: isHovered && !loading 
              ? '0 0 20px rgba(188, 125, 255, 0.4)' 
              : 'none',
            transition: 'all 0.2s cubic-bezier(0.25, 0.8, 0.25, 1)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}
        >
          {loading ? (
             <Loader2 size={18} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} />
          ) : (
            <Play size={18} fill="currentColor" />
          )}
          {loading ? 'Running...' : 'Run Pipeline'}
        </button>
      </div>

      {(result || error) && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.8)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999
          }}
          onClick={closeModal}
        >
          <div
            style={{
              background: '#0f0f0f',
              border: '1px solid rgba(188, 125, 255, 0.15)',
              borderRadius: '24px',
              padding: '32px',
              minWidth: '420px',
              maxWidth: '500px',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5), 0 0 40px rgba(188, 125, 255, 0.1)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '28px'
            }}>
              <h2 style={{
                margin: 0,
                fontSize: '20px',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                color: error ? '#ff6b6b' : '#81EDFB'
              }}>
                {error ? <AlertTriangle size={24} /> : <CheckCircle size={24} />}
                {error ? 'Execution Error' : 'Pipeline Analysis'}
              </h2>
              <button
                onClick={closeModal}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'rgba(255, 255, 255, 0.4)',
                  cursor: 'pointer',
                  padding: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  transition: 'color 0.2s'
                }}
              >
                <X size={24} />
              </button>
            </div>

            {error ? (
              <div style={{ 
                padding: '16px',
                background: 'rgba(255, 107, 107, 0.1)',
                border: '1px solid rgba(255, 107, 107, 0.2)',
                borderRadius: '12px',
                color: '#ff6b6b', 
                fontSize: '14px',
                lineHeight: 1.6
              }}>
                {error}
              </div>
            ) : result && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '16px'
                }}>
                  {[
                    { label: 'Nodes', value: result.num_nodes, color: '#bc7dff' },
                    { label: 'Edges', value: result.num_edges, color: '#81edfb' },
                    { label: 'Valid', value: result.is_dag ? 'Yes' : 'No', color: result.is_dag ? '#48bb78' : '#ff6b6b' }
                  ].map((stat, i) => (
                    <div key={i} style={{
                      background: 'rgba(255, 255, 255, 0.03)',
                      borderRadius: '16px',
                      padding: '16px',
                      textAlign: 'center',
                      border: '1px solid rgba(255, 255, 255, 0.05)'
                    }}>
                      <div style={{ 
                        fontSize: '24px', 
                        fontWeight: 700, 
                        color: stat.color,
                        marginBottom: '4px'
                      }}>
                        {stat.value}
                      </div>
                      <div style={{ 
                        fontSize: '11px', 
                        color: 'rgba(255, 255, 255, 0.5)',
                        textTransform: 'uppercase',
                        fontWeight: 600,
                        letterSpacing: '0.5px'
                      }}>
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{
                  padding: '16px',
                  background: result.is_dag 
                    ? 'rgba(72, 187, 120, 0.1)' 
                    : 'rgba(255, 107, 107, 0.1)',
                  borderRadius: '12px',
                  border: `1px solid ${result.is_dag ? 'rgba(72, 187, 120, 0.2)' : 'rgba(255, 107, 107, 0.2)'}`,
                  fontSize: '14px',
                  color: result.is_dag ? '#48bb78' : '#ff6b6b',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}>
                  {result.is_dag ? <CheckCircle size={18} /> : <AlertTriangle size={18} />}
                  <div>
                    {result.is_dag 
                      ? 'Pipeline is topologically valid.'
                      : 'Cycle detected! Infinite loops are not allowed.'}
                  </div>
                </div>
              </div>
            )}

            <button
              onClick={closeModal}
              style={{
                marginTop: '32px',
                width: '100%',
                padding: '14px',
                fontSize: '14px',
                fontWeight: 600,
                color: '#E6DDFD',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(188, 125, 255, 0.2)',
                borderRadius: '12px',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              Back to Editor
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </>
  );
};
