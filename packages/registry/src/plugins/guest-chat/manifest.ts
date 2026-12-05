import { definePluginItem } from "../define-item";

const guestChatFiles = [
  "palines/plugins/guest-chat/cleanup.ts",
  "palines/plugins/guest-chat/guest-auth.ts",
  "palines/plugins/guest-chat/guest-body.ts",
  "palines/plugins/guest-chat/guest-cleanup-auth.ts",
  "palines/plugins/guest-chat/guest-cleanup.ts",
  "palines/plugins/guest-chat/guest-credential.ts",
  "palines/plugins/guest-chat/guest-ip.ts",
  "palines/plugins/guest-chat/guest-model.ts",
  "palines/plugins/guest-chat/guest-policy.ts",
  "palines/plugins/guest-chat/guest-retention.ts",
  "palines/plugins/guest-chat/guest-queries.ts",
  "palines/plugins/guest-chat/guest-scheduler.ts",
  "palines/plugins/guest-chat/guest-schema.ts",
  "palines/plugins/guest-chat/instrumentation.ts",
  "palines/plugins/guest-chat/routes/create-session.ts",
  "palines/plugins/guest-chat/session-profile.ts",
  "palines/plugins/guest-chat/signed-out.tsx",
];

const guestChatItem = definePluginItem(
  {
    name: "guest-chat",
    description:
      "Disposable text chat for visitors with isolated sessions and bounded cleanup",
    dependencies: ["ai", "drizzle-orm", "zod"],
    files: [
      ...guestChatFiles.map((file) => ({
        path: `src/plugins/guest-chat/src/${file.slice("palines/plugins/guest-chat/".length)}`,
        target: `~/${file}`,
        type: "registry:file" as const,
      })),
      {
        path: "src/plugins/guest-chat/adapters/agent/instrumentation/guest-retention.ts",
        target: "~/agent/instrumentation/guest-retention.ts",
        type: "registry:file",
      },
      {
        path: "src/plugins/guest-chat/adapters/app/api/eve-guest/route.ts",
        target: "~/app/api/eve-guest/route.ts",
        type: "registry:file",
      },
    ],
  },
  {
    uiBase: "base",
    databaseSchemas: ["palines/plugins/guest-chat/guest-schema.ts"],
    sessionAuthenticator: "palines-disposable-guest",
  }
);
const guestChatDefinition = guestChatItem.meta.palines;
export { guestChatItem, guestChatDefinition, guestChatFiles };
