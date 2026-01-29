// nodes/index.js
// Auto-generate node components from configs using BaseNode
// ----------------------------------------------------------

import { BaseNode } from './BaseNode';
import { inputNodeConfig } from './configs/inputNode.config';
import { outputNodeConfig } from './configs/outputNode.config';
import { llmNodeConfig } from './configs/llmNode.config';
import { filterNodeConfig } from './configs/filterNode.config';
import { mergeNodeConfig } from './configs/mergeNode.config';
import { apiNodeConfig } from './configs/apiNode.config';
import { transformNodeConfig } from './configs/transformNode.config';
import { conditionNodeConfig } from './configs/conditionNode.config';

// Import special TextNode that has custom behavior
import { TextNode } from '../textNode';

/**
 * Factory function to create a node component from a config
 * This is the magic that makes adding new nodes trivial
 */
const createNodeFromConfig = (config) => {
  const NodeComponent = (props) => (
    <BaseNode {...props} config={config} />
  );
  NodeComponent.displayName = `${config.label}Node`;
  return NodeComponent;
};

// Generate node components from configs
export const InputNode = createNodeFromConfig(inputNodeConfig);
export const OutputNode = createNodeFromConfig(outputNodeConfig);
export const LLMNode = createNodeFromConfig(llmNodeConfig);
export const FilterNode = createNodeFromConfig(filterNodeConfig);
export const MergeNode = createNodeFromConfig(mergeNodeConfig);
export const APINode = createNodeFromConfig(apiNodeConfig);
export const TransformNode = createNodeFromConfig(transformNodeConfig);
export const ConditionNode = createNodeFromConfig(conditionNodeConfig);

// Node types object for ReactFlow registration
// TextNode is special and uses its own implementation
export const nodeTypes = {
  customInput: InputNode,
  customOutput: OutputNode,
  llm: LLMNode,
  text: TextNode,  // Special TextNode with dynamic handles
  filter: FilterNode,
  merge: MergeNode,
  api: APINode,
  transform: TransformNode,
  condition: ConditionNode,
};

// Export configs for reference
export * from './configs';
