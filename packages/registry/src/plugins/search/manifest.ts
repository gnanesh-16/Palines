import { definePluginItem } from "../define-item";

const searchFiles = [
  "palines/plugins/search/backfill.ts",
  "palines/plugins/search/chat-server.ts",
  "palines/plugins/search/chat-ui.ts",
  "palines/plugins/search/sidebar-item.tsx",
  "palines/plugins/search/router.ts",
  "palines/plugins/search/search-backfill.ts",
  "palines/plugins/search/search-chats.tsx",
  "palines/plugins/search/search-command.tsx",
  "palines/plugins/search/search-surface.tsx",
  "palines/plugins/search/search-surface-props.ts",
  "palines/plugins/search/search-hook.ts",
  "palines/plugins/search/search-queries.ts",
  "palines/plugins/search/search-results-view.tsx",
  "palines/plugins/search/search-schema.ts",
  "palines/plugins/search/search-text.ts",
  "palines/plugins/search/use-debounced-search.ts",
  "agent/hooks/search.ts",
];

const searchItem = definePluginItem(
  {
    dependencies: [
      "@tanstack/react-query",
      "@trpc/server",
      "drizzle-orm",
      "lucide-react",
    ],
    name: "search",
    board: {
      description: "Find messages and open threads across Board channels.",
      slot: "thread-search",
    },
    registryDependencies: [
      "alert",
      "button",
      "command",
      "dialog",
      "empty",
      "sidebar",
      "skeleton",
    ],
    description: "Search chat titles and conversation text",
    files: searchFiles.map((file) => ({
      path: file.startsWith("palines/plugins/search/")
        ? `src/plugins/search/src/${file.slice("palines/plugins/search/".length)}`
        : `src/plugins/search/adapters/${file}`,
      target: `~/${file}`,
      type: "registry:file" as const,
    })),
  },
  {
    uiBase: "base",
    databaseSchemas: ["palines/plugins/search/search-schema.ts"],
  }
);
const searchDefinition = searchItem.meta.palines;
export { searchItem, searchFiles, searchDefinition };
