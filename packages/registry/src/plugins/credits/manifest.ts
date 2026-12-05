import { definePluginItem } from "../define-item";

const creditsFiles = [
  "palines/plugins/credits/balance.tsx",
  "palines/plugins/credits/billing.ts",
  "palines/plugins/credits/chat-ui.ts",
  "palines/plugins/credits/credits-queries.ts",
  "palines/plugins/credits/credits-schema.ts",
  "palines/plugins/credits/router.ts",
  "palines/plugins/credits/use-credits.ts",
];

const creditsItem = definePluginItem(
  {
    name: "credits",
    dependencies: ["@tanstack/react-query", "drizzle-orm", "lucide-react"],
    description: "Credit balances, spending admission, and atomic usage debits",
    files: creditsFiles.map((file) => ({
      path: `src/plugins/credits/src/${file.slice("palines/plugins/credits/".length)}`,
      target: `~/${file}`,
      type: "registry:file" as const,
    })),
  },
  {
    uiBase: "base",
    databaseSchemas: ["palines/plugins/credits/credits-schema.ts"],
  }
);
const creditsDefinition = creditsItem.meta.palines;
export { creditsItem, creditsFiles, creditsDefinition };
