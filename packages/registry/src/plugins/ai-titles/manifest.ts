import { definePluginItem } from "../define-item";

const aiTitlesFiles = [
  "palines/plugins/ai-titles/chat-server.ts",
  "palines/plugins/ai-titles/generate-title.ts",
  "palines/plugins/ai-titles/title-queries.ts",
];

const aiTitlesItem = definePluginItem({
  name: "ai-titles",
  dependencies: ["drizzle-orm"],
  description: "Automatically name new chats with AI",
  files: aiTitlesFiles.map((file) => ({
    path: `src/plugins/ai-titles/src/${file.slice("palines/plugins/ai-titles/".length)}`,
    target: `~/${file}`,
    type: "registry:file" as const,
  })),
});
const aiTitlesDefinition = aiTitlesItem.meta.palines;
export { aiTitlesItem, aiTitlesFiles, aiTitlesDefinition };
