import { act } from 'react-dom/test-utils';
import { useStore } from './store';

describe('Zustand Store', () => {
  const originalState = useStore.getState();

  beforeEach(() => {
    useStore.setState(originalState, true);
  });

  test('should initially have empty nodes and edges', () => {
    const { nodes, edges } = useStore.getState();
    expect(nodes).toEqual([]);
    expect(edges).toEqual([]);
  });

  test('should add a node correctly', () => {
    const newNode = { id: 'test-1', type: 'customInput', data: { label: 'Test Node' } };
    
    act(() => {
      useStore.getState().addNode(newNode);
    });

    const { nodes } = useStore.getState();
    expect(nodes).toHaveLength(1);
    expect(nodes[0]).toEqual(newNode);
  });

  test('should generate unique node IDs', () => {
    let id1, id2;
    
    act(() => {
      id1 = useStore.getState().getNodeID('customInput');
      id2 = useStore.getState().getNodeID('customInput');
    });

    expect(id1).toBe('customInput-1');
    expect(id2).toBe('customInput-2');
  });

  test('should update node field', () => {
    const newNode = { id: 'node-1', data: { label: 'Old Label' } };
    
    act(() => {
      useStore.getState().addNode(newNode);
      useStore.getState().updateNodeField('node-1', 'label', 'New Label');
    });

    const { nodes } = useStore.getState();
    expect(nodes[0].data.label).toBe('New Label');
  });

  test('should remove a node and connected edges', () => {
    act(() => {
      // Add Two nodes
      useStore.getState().addNode({ id: '1' });
      useStore.getState().addNode({ id: '2' });
      // Add an edge connecting them (manually for test)
      useStore.setState({ edges: [{ id: 'e1-2', source: '1', target: '2' }] });
    });

    // Verify setup
    expect(useStore.getState().nodes).toHaveLength(2);
    expect(useStore.getState().edges).toHaveLength(1);

    // Remove node 1
    act(() => {
      useStore.getState().removeNode('1');
    });

    const { nodes, edges } = useStore.getState();
    expect(nodes).toHaveLength(1);
    expect(nodes[0].id).toBe('2');
    expect(edges).toHaveLength(0); // Edge should be removed
  });
});
