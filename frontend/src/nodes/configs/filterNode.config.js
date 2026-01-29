import { Filter } from 'lucide-react';

// configs/filterNode.config.js
// Configuration for Filter Node (NEW)

export const filterNodeConfig = {
  type: 'filter',
  label: 'Filter',
  icon: <Filter />,
  
  handles: [
    { type: 'target', position: 'left', id: 'input' },
    { type: 'source', position: 'right', id: 'output' }
  ],
  
  fields: [
    {
      type: 'select',
      name: 'condition',
      label: 'Condition',
      options: ['Contains', 'Equals', 'Starts With', 'Ends With', 'Regex'],
      defaultValue: 'Contains'
    },
    {
      type: 'text',
      name: 'value',
      label: 'Value',
      defaultValue: '',
      placeholder: 'Enter filter value'
    }
  ]
};
