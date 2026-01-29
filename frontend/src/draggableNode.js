import { FileText, Bot, Upload, Type, Filter, GitMerge, Globe, Zap, Split } from 'lucide-react';

export const DraggableNode = ({ type, label }) => {
    const onDragStart = (event, nodeType) => {
      const appData = { nodeType }
      event.target.style.cursor = 'grabbing';
      event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
      event.dataTransfer.effectAllowed = 'move';
    };

    const getIcon = (type) => {
      switch (type) {
        case 'customInput': return <FileText size={20} color="#81edfb" />;
        case 'llm': return <Bot size={20} color="#bc7dff" />;
        case 'customOutput': return <Upload size={20} color="#ff7eb3" />;
        case 'text': return <Type size={20} color="#e6ddfd" />;
        case 'filter': return <Filter size={20} color="#ffab42" />;
        case 'merge': return <GitMerge size={20} color="#81edfb" />;
        case 'api': return <Globe size={20} color="#bc7dff" />;
        case 'transform': return <Zap size={20} color="#ffab42" />;
        case 'condition': return <Split size={20} color="#81edfb" />;
        default: return <FileText size={20} />;
      }
    };
  
    return (
      <div
        className={type}
        onDragStart={(event) => onDragStart(event, type)}
        onDragEnd={(event) => (event.target.style.cursor = 'grab')}
        draggable
        style={{ 
          cursor: 'grab', 
          width: '56px',
          height: '56px',
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          flexDirection: 'column',
          gap: '4px',
          borderRadius: '12px',
          background: 'rgba(255, 255, 255, 0.03)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          transition: 'all 0.2s cubic-bezier(0.25, 0.8, 0.25, 1)',
        }}
      >
          <span style={{ 
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' 
          }}>
              {getIcon(type)}
          </span>
          <span style={{ 
            color: 'rgba(255, 255, 255, 0.7)', 
            fontSize: '10px',
            fontWeight: 500,
            fontFamily: 'Inter, sans-serif'
          }}>
              {label}
          </span>
      </div>
    );
  };