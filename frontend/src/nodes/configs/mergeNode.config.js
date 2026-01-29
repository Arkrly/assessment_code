import { GitMerge } from 'lucide-react';

// configs/mergeNode.config.js
// Configuration for Merge Node (NEW)

export const mergeNodeConfig = {
  type: 'merge',
  label: 'Merge',
  icon: <GitMerge />,
  
  handles: [
    { type: 'target', position: 'left', id: 'input1', label: 'Input 1' },
    { type: 'target', position: 'left', id: 'input2', label: 'Input 2' },
    { type: 'target', position: 'left', id: 'input3', label: 'Input 3' },
    { type: 'source', position: 'right', id: 'output' }
  ],
  
  fields: [
    {
      type: 'select',
      name: 'strategy',
      label: 'Merge Strategy',
      options: ['Concatenate', 'JSON Object', 'Array', 'First Non-Empty'],
      defaultValue: 'Concatenate'
    },
    {
      type: 'text',
      name: 'separator',
      label: 'Separator',
      defaultValue: '\\n',
      placeholder: 'Separator for concat'
    }
  ]
};
