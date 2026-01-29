import { Bot } from 'lucide-react';

export const llmNodeConfig = {
  type: 'llm',
  label: 'LLM',
  icon: <Bot />,
  
  handles: [
    { type: 'target', position: 'left', id: 'system', label: 'System' },
    { type: 'target', position: 'left', id: 'prompt', label: 'Prompt' },
    { type: 'source', position: 'right', id: 'response' }
  ],
  
  fields: [],
  
  content: 'This is a LLM node. Connect system and prompt inputs to generate responses.'
};
