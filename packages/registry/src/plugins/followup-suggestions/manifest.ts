import { definePluginItem } from "../define-item";

const followupSuggestionsFiles = [
  "palines/plugins/followup-suggestions/chat-server.ts",
  "palines/plugins/followup-suggestions/chat-ui.ts",
  "palines/plugins/followup-suggestions/followup-completion.ts",
  "palines/plugins/followup-suggestions/followup-context.ts",
  "palines/plugins/followup-suggestions/followup-hook.ts",
  "palines/plugins/followup-suggestions/followup-queries.ts",
  "palines/plugins/followup-suggestions/followup-schema.ts",
  "palines/plugins/followup-suggestions/followup-suggestions-view.tsx",
  "palines/plugins/followup-suggestions/generate-suggestions.ts",
  "palines/plugins/followup-suggestions/router.ts",
  "palines/plugins/followup-suggestions/suggestion-output.ts",
  "palines/plugins/followup-suggestions/suggestions.tsx",
  "palines/plugins/followup-suggestions/use-followups.ts",
  "agent/hooks/followup-suggestions.ts",
];

const followupSuggestionsItem = definePluginItem(
  {
    dependencies: ["@tanstack/react-query", "drizzle-orm", "lucide-react"],
    name: "followup-suggestions",
    description: "Durable follow-up suggestions for completed answers",
    files: followupSuggestionsFiles.map((file) => ({
      path: file.startsWith("palines/plugins/followup-suggestions/")
        ? `src/plugins/followup-suggestions/src/${file.slice("palines/plugins/followup-suggestions/".length)}`
        : `src/plugins/followup-suggestions/adapters/${file}`,
      target: `~/${file}`,
      type: "registry:file" as const,
    })),
  },
  {
    uiBase: "base",
    databaseSchemas: [
      "palines/plugins/followup-suggestions/followup-schema.ts",
    ],
  }
);
const followupSuggestionsDefinition = followupSuggestionsItem.meta.palines;
export {
  followupSuggestionsItem,
  followupSuggestionsFiles,
  followupSuggestionsDefinition,
};
