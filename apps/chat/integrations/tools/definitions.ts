import { installedToolDefinitions } from "@/palines/generated/tool-definitions";
import { validateToolDefinitions } from "@/palines/core/tools/tool-definition";
import type { ToolDefinition } from "@/palines/core/tools/tool-definition";

export const toolDefinitions: readonly ToolDefinition[] =
  validateToolDefinitions([...installedToolDefinitions]);
