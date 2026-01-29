import { FileText } from 'lucide-react';

export const inputNodeConfig = {
  type: 'customInput',
  label: 'Input',
  icon: <FileText />,
  
  handles: [
    { type: 'source', position: 'right', id: 'value' }
  ],
  
  fields: [
    {
      type: 'text',
      name: 'inputName',
      label: 'Name',
      defaultValue: (id) => id.replace('customInput-', 'input_'),
      placeholder: 'Enter input name'
    },
    {
      type: 'select',
      name: 'inputType',
      label: 'Type',
      options: ['Text', 'File'],
      defaultValue: 'Text'
    }
  ]
};
