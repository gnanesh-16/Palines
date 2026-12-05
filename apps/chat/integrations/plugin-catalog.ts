import { installedPlugins as installedPluginsInput } from "@/palines/generated/installed";

export const installedPlugins: ReadonlySet<string> = new Set(
  installedPluginsInput
);
