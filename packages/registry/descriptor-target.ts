import type { RegistryItem } from "shadcn/schema";

export const descriptorTarget = (
  item: Readonly<RegistryItem>
): string | undefined => {
  const metadata: unknown = item.meta?.palines;
  if (
    typeof metadata !== "object" ||
    metadata === null ||
    !("kind" in metadata)
  ) {
    return undefined;
  }
  if (metadata.kind === "plugin") {
    return `~/palines/plugins/${item.name}/plugin.json`;
  }
  if (metadata.kind === "tool") {
    return `~/palines/tools/${item.name}/palines.json`;
  }
  return undefined;
};
