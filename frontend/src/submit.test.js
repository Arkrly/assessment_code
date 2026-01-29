import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { SubmitButton } from './submit';
import '@testing-library/jest-dom';

// Mock the store
jest.mock('./store', () => ({
  useStore: (selector) => {
    // Mock return value for selector(state)
    return selector({
      nodes: [{ id: '1' }, { id: '2' }],
      edges: [{ id: 'e1-2', source: '1', target: '2' }]
    });
  }
}));

describe('SubmitButton Component', () => {
  beforeEach(() => {
    // Clear mocks
    global.fetch = jest.fn();
  });

  test('renders Run Pipeline button by default', () => {
    render(<SubmitButton />);
    expect(screen.getByText('Run Pipeline')).toBeInTheDocument();
  });

  test('shows loading state when clicked', async () => {
    // Mock a slow API response
    global.fetch.mockImplementationOnce(() => 
      new Promise(resolve => setTimeout(() => resolve({ ok: true, json: () => ({}) }), 100))
    );

    render(<SubmitButton />);
    const button = screen.getByText('Run Pipeline');
    
    fireEvent.click(button);
    
    expect(screen.getByText('Running...')).toBeInTheDocument();
    
    await waitFor(() => {
      expect(screen.getByText('Run Pipeline')).toBeInTheDocument();
    });
  });

  test('displays successful result modal', async () => {
    // Mock successful API response
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        num_nodes: 2,
        num_edges: 1,
        is_dag: true
      })
    });

    render(<SubmitButton />);
    fireEvent.click(screen.getByText('Run Pipeline'));

    // Wait for modal to appear (looking for text inside it)
    await waitFor(() => {
      expect(screen.getByText('Pipeline Analysis')).toBeInTheDocument();
      expect(screen.getByText('Pipeline is topologically valid.')).toBeInTheDocument();
      expect(screen.getByText('2')).toBeInTheDocument(); // num_nodes
      expect(screen.getByText('1')).toBeInTheDocument(); // num_edges
    });
  });

  test('displays error message on API failure', async () => {
    // Mock failed API response
    global.fetch.mockRejectedValueOnce(new Error('Network Error'));

    render(<SubmitButton />);
    fireEvent.click(screen.getByText('Run Pipeline'));

    await waitFor(() => {
      expect(screen.getByText('Execution Error')).toBeInTheDocument();
      expect(screen.getByText('Network Error')).toBeInTheDocument();
    });
  });
});
