import { definePluginItem } from "../define-item";

const feedbackFiles = [
  "palines/plugins/feedback/chat-server.ts",
  "palines/plugins/feedback/chat-ui.ts",
  "palines/plugins/feedback/feedback-actions.tsx",
  "palines/plugins/feedback/message-vote-actions.tsx",
  "palines/plugins/feedback/feedback-queries.ts",
  "palines/plugins/feedback/router.ts",
  "palines/plugins/feedback/feedback-schema.ts",
  "palines/plugins/feedback/vote-message.ts",
];

const feedbackItem = definePluginItem(
  {
    dependencies: [
      "@tanstack/react-query",
      "@trpc/server",
      "drizzle-orm",
      "lucide-react",
      "sonner",
    ],
    name: "feedback",
    description: "Private feedback on assistant messages",
    files: feedbackFiles.map((file) => ({
      path: `src/plugins/feedback/src/${file.slice("palines/plugins/feedback/".length)}`,
      target: `~/${file}`,
      type: "registry:file",
    })),
  },
  {
    uiBase: "base",
    databaseSchemas: ["palines/plugins/feedback/feedback-schema.ts"],
  }
);
const feedbackDefinition = feedbackItem.meta.palines;
export { feedbackItem, feedbackFiles, feedbackDefinition };
