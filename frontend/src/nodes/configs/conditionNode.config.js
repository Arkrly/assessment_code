import { Split } from 'lucide-react';

export const conditionNodeConfig = {
  type: 'condition',
  label: 'Condition',
  icon: <Split />,
  
  handles: [
    { type: 'target', position: 'left', id: 'input' },
    { type: 'source', position: 'right', id: 'true', label: 'True' },
    { type: 'source', position: 'right', id: 'false', label: 'False' }
  ],
  
  fields: [
    {
      type: 'select',
      name: 'operator',
      label: 'Operator',
      options: [
        'Equals',
        'Not Equals',
        'Contains',
        'Greater Than',
        'Less Than',
        'Is Empty',
        'Is Not Empty'
      ],
      defaultValue: 'Equals'
    },
    {
      type: 'text',
      name: 'compareValue',
      label: 'Compare Value',
      defaultValue: '',
      placeholder: 'Value to compare against'
    }
  ]
};
