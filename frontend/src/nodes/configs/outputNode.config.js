import { Upload } from 'lucide-react';

export const outputNodeConfig = {
  type: 'customOutput',
  label: 'Output',
  icon: <Upload />,
  
  handles: [
    { type: 'target', position: 'left', id: 'value' }
  ],
  
  fields: [
    {
      type: 'text',
      name: 'outputName',
      label: 'Name',
      defaultValue: (id) => id.replace('customOutput-', 'output_'),
      placeholder: 'Enter output name'
    },
    {
      type: 'select',
      name: 'outputType',
      label: 'Type',
      options: ['Text', 'Image'],
      defaultValue: 'Text'
    }
  ]
};
