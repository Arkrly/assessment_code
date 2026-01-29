import { Globe } from 'lucide-react';

// configs/apiNode.config.js
// Configuration for API Node (NEW)

export const apiNodeConfig = {
  type: 'api',
  label: 'API',
  icon: <Globe />,
  
  handles: [
    { type: 'target', position: 'left', id: 'body', label: 'Body' },
    { type: 'source', position: 'right', id: 'response' }
  ],
  
  fields: [
    {
      type: 'text',
      name: 'url',
      label: 'URL',
      defaultValue: '',
      placeholder: 'https://api.example.com/endpoint'
    },
    {
      type: 'select',
      name: 'method',
      label: 'Method',
      options: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
      defaultValue: 'GET'
    },
    {
      type: 'textarea',
      name: 'headers',
      label: 'Headers (JSON)',
      defaultValue: '{}',
      placeholder: '{"Authorization": "Bearer token"}',
      rows: 2
    }
  ]
};
