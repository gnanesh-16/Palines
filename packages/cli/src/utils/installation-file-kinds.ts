/** Lifecycle, not edit permission. Files outside installation claims are application code. */
export type InstallationFileKind =
  | "application"
  | "source"
  | "generated"
  | "record";

export const installationRecordPaths = [
  "palines/agent-recipe.json",
  "palines/installed-source.json",
  "palines/installed-source-content.json",
  "palines/installed-dependencies.json",
  "palines/retained-plugin-schemas.json",
] as const;

const records = new Set<string>(installationRecordPaths);

export const installationFileKind = (
  file: string,
  sourcePaths: ReadonlySet<string>
): InstallationFileKind => {
  if (records.has(file)) {
    return "record";
  }
  if (file.startsWith("palines/generated/")) {
    return "generated";
  }
  if (
    file.startsWith("integrations/") ||
    file === "chat.config.ts" ||
    file === ".env.example"
  ) {
    return "application";
  }
  return sourcePaths.has(file) ? "source" : "application";
};
