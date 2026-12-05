import { toolDefinitions } from "./definitions";
import { installedToolNames as installedToolNamesInput } from "@/palines/generated/installed-tools";

export const installedToolNames: ReadonlySet<string> = new Set([
  ...installedToolNamesInput,
  ...toolDefinitions.map((definition) => definition.name),
]);
