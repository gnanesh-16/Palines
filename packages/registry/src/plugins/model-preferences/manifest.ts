import { definePluginItem } from "../define-item";

const modelPreferencesFiles = [
  "palines/plugins/model-preferences/apply-model-preferences.ts",
  "palines/plugins/model-preferences/chat-ui.ts",
  "palines/plugins/model-preferences/settings-link.tsx",
  "palines/plugins/model-preferences/model-preferences-queries.ts",
  "palines/plugins/model-preferences/model-preferences-schema.ts",
  "palines/plugins/model-preferences/model-row.tsx",
  "palines/plugins/model-preferences/models-page.tsx",
  "palines/plugins/model-preferences/models-settings.tsx",
  "palines/plugins/model-preferences/models-table.tsx",
  "palines/plugins/model-preferences/router.ts",
  "palines/plugins/model-preferences/model-visibility.ts",
  "app/(chat)/settings/models/page.tsx",
];

const modelPreferencesItem = definePluginItem(
  {
    name: "model-preferences",
    registryDependencies: ["@palines/model-logo"],
    dependencies: [
      "@tanstack/react-query",
      "drizzle-orm",
      "lucide-react",
      "sonner",
    ],
    description: "Per-user model visibility and model settings",
    files: modelPreferencesFiles.map((file) => ({
      path: file.startsWith("palines/plugins/model-preferences/")
        ? `src/plugins/model-preferences/src/${file.slice("palines/plugins/model-preferences/".length)}`
        : `src/plugins/model-preferences/adapters/${file}`,
      target: `~/${file}`,
      type: "registry:file" as const,
    })),
  },
  {
    uiBase: "base",
    databaseSchemas: [
      "palines/plugins/model-preferences/model-preferences-schema.ts",
    ],
  }
);
const modelPreferencesDefinition = modelPreferencesItem.meta.palines;
export {
  modelPreferencesItem,
  modelPreferencesFiles,
  modelPreferencesDefinition,
};
