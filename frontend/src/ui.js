// ui.js
// Displays the drag-and-drop UI with VectorShift styling
// -------------------------------------------------------

import { useState, useRef, useCallback, useEffect } from 'react';
import ReactFlow, { Background, MiniMap } from 'reactflow';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { nodeTypes } from './nodes';
import ButtonEdge from './edges/ButtonEdge';
import { CustomControls } from './ui/CustomControls';
import { DraggableWrapper } from './ui/DraggableWrapper';

import 'reactflow/dist/style.css';

const gridSize = 20;
const proOptions = { hideAttribution: true };
const edgeTypes = {
  buttonEdge: ButtonEdge,
};

const getContrastColor = (hex) => {
  if (!hex || !hex.startsWith('#')) return '#ffffff';
  const r = parseInt(hex.substr(1, 2), 16);
  const g = parseInt(hex.substr(3, 2), 16);
  const b = parseInt(hex.substr(5, 2), 16);
  const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
  return (yiq >= 128) ? '#0a0a0a' : '#ffffff';
};

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
  canvasBackground: state.canvasBackground,
});

export const PipelineUI = () => {
    const reactFlowWrapper = useRef(null);
    const [reactFlowInstance, setReactFlowInstance] = useState(null);
    const {
      nodes,
      edges,
      getNodeID,
      addNode,
      onNodesChange,
      onEdgesChange,
      onConnect,
      canvasBackground
    } = useStore(selector, shallow);

    // Update edge color and node theme based on canvas background contrast
    useEffect(() => {
      const isLightBg = getContrastColor(canvasBackground) === '#0a0a0a';
      
      // Adaptive colors
      const edgeColor = isLightBg ? '#555555' : '#e0e0e0';
      const nodeBg = isLightBg ? 'rgba(255, 255, 255, 0.9)' : 'rgba(15, 15, 15, 0.7)';
      const textPrimary = isLightBg ? '#1a1a1a' : '#ffffff';
      const textMuted = isLightBg ? '#4a4a4a' : '#8b7da8';
      
      const bgElevated = isLightBg ? 'rgba(255, 255, 255, 0.95)' : 'rgba(15, 15, 15, 0.85)';
      const borderElevated = isLightBg ? 'rgba(0, 0, 0, 0.1)' : 'rgba(188, 125, 255, 0.3)';
      
      const root = document.documentElement;
      root.style.setProperty('--color-edge', edgeColor);
      root.style.setProperty('--color-bg-node', nodeBg);
      root.style.setProperty('--color-text-primary', textPrimary);
      root.style.setProperty('--color-text-muted', textMuted);
      root.style.setProperty('--color-bg-elevated', bgElevated);
      root.style.setProperty('--color-border-elevated', borderElevated);
    }, [canvasBackground]);

    const getInitNodeData = (nodeID, type) => {
      let nodeData = { id: nodeID, nodeType: `${type}` };
      return nodeData;
    }

    const onDrop = useCallback(
        (event) => {
          event.preventDefault();
    
          const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
          if (event?.dataTransfer?.getData('application/reactflow')) {
            const appData = JSON.parse(event.dataTransfer.getData('application/reactflow'));
            const type = appData?.nodeType;
      
            // check if the dropped element is valid
            if (typeof type === 'undefined' || !type) {
              return;
            }
      
            const position = reactFlowInstance.project({
              x: event.clientX - reactFlowBounds.left,
              y: event.clientY - reactFlowBounds.top,
            });

            const nodeID = getNodeID(type);
            const newNode = {
              id: nodeID,
              type,
              position,
              data: getInitNodeData(nodeID, type),
            };
      
            addNode(newNode);
          }
        },
        [reactFlowInstance, getNodeID, addNode]
    );

    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    return (
        <>
        <div ref={reactFlowWrapper} style={{width: '100%', flex: 1, position: 'relative', background: canvasBackground}}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onDrop={onDrop}
                onDragOver={onDragOver}
                onInit={setReactFlowInstance}
                nodeTypes={nodeTypes}
                edgeTypes={edgeTypes}
                proOptions={proOptions}
                snapGrid={[gridSize, gridSize]}
                connectionLineType='smoothstep'
                defaultViewport={{ x: 0, y: 0, zoom: 0.8 }}
                minZoom={0.5}
                maxZoom={2}
            >
                <Background 
                  variant="dots" 
                  gap={gridSize} 
                  size={1}
                  color="rgba(188, 125, 255, 0.2)"
                />
                <CustomControls />
                <DraggableWrapper style={{ position: 'absolute', bottom: 20, right: 20, zIndex: 4, cursor: 'grab' }}>
                  <MiniMap 
                    nodeStrokeWidth={3}
                    zoomable
                    pannable
                    maskColor="rgba(0, 0, 0, 0.7)"
                    style={{
                      backgroundColor: 'var(--color-bg-elevated)',
                      border: '1px solid var(--color-border-elevated)',
                      borderRadius: '8px',
                      // Reset MiniMap positioning so it fits inside the wrapper
                      position: 'static',
                      margin: 0,
                    }}
                    nodeColor={(node) => {
                      return '#bc7dff';
                    }}
                  />
                </DraggableWrapper>
            </ReactFlow>
        </div>
        </>
    )
}
