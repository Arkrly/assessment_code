// configs/index.js
// Export all node configurations
// --------------------------------

export { inputNodeConfig } from './inputNode.config';
export { outputNodeConfig } from './outputNode.config';
export { llmNodeConfig } from './llmNode.config';
export { filterNodeConfig } from './filterNode.config';
export { mergeNodeConfig } from './mergeNode.config';
export { apiNodeConfig } from './apiNode.config';
export { transformNodeConfig } from './transformNode.config';
export { conditionNodeConfig } from './conditionNode.config';

// Array of all configs for easy iteration
export const allNodeConfigs = [
  // Import dynamically to avoid circular deps
];
