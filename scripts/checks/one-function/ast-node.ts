// The slice of the oxc AST the checks read: a node's type, and its other fields looked up by name.
export type AstNode = { type: string; [field: string]: unknown }
