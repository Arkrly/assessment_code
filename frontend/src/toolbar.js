// toolbar.js
// VectorShift-styled floating dock toolbar
// -----------------------------------------

import { DraggableNode } from './draggableNode';
import { DraggableWrapper } from './ui/DraggableWrapper';

export const PipelineToolbar = () => {
    return (
        <DraggableWrapper style={{
            top: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 100,
            display: 'flex', 
            gap: '4px', /* Tight spacing */
            padding: '10px 14px',
            background: 'rgba(26, 26, 26, 0.7)', 
            backdropFilter: 'blur(20px)',
            borderRadius: '24px',
            border: '1px solid rgba(188, 125, 255, 0.2)',
            boxShadow: '0 24px 48px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255,255,255,0.12)',
            transition: 'box-shadow 0.3s ease', // Only transition box-shadow/border, not transform which is controlled by drag
            cursor: 'grab'
        }}>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                {/* Core Nodes Group */}
                <DraggableNode type='customInput' label='Input' />
                <DraggableNode type='llm' label='LLM' />
                <DraggableNode type='customOutput' label='Output' />
                <DraggableNode type='text' label='Text' />
                
                {/* Visual Separator */}
                <div style={{ 
                    width: '1px', 
                    height: '32px', 
                    background: 'rgba(255, 255, 255, 0.1)',
                    margin: '0 8px' 
                }} />
                
                {/* Logic Nodes Group */}
                <DraggableNode type='filter' label='Filter' />
                <DraggableNode type='merge' label='Merge' />
                <DraggableNode type='api' label='API' />
                <DraggableNode type='transform' label='Transform' />
                <DraggableNode type='condition' label='Condition' />
            </div>
        </DraggableWrapper>
    );
};
