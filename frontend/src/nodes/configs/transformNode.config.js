import { Zap } from 'lucide-react';

export const transformNodeConfig = {
  type: 'transform',
  label: 'Transform',
  icon: <Zap />,
  
  handles: [
    { type: 'target', position: 'left', id: 'input' },
    { type: 'source', position: 'right', id: 'output' }
  ],
  
  fields: [
    {
      type: 'select',
      name: 'operation',
      label: 'Operation',
      options: [
        'Uppercase',
        'Lowercase',
        'Trim',
        'Split Lines',
        'Join Lines',
        'Parse JSON',
        'Stringify JSON',
        'Base64 Encode',
        'Base64 Decode'
      ],
      defaultValue: 'Uppercase'
    }
  ]
};
