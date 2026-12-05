import { definePluginItem } from "../define-item";

const sharingFiles = [
  "palines/plugins/sharing/chat-server.ts",
  "palines/plugins/sharing/chat-ui.ts",
  "palines/plugins/sharing/public-conversation.ts",
  "palines/plugins/sharing/queries.ts",
  "palines/plugins/sharing/router.ts",
  "palines/plugins/sharing/ui/chat-contributions.tsx",
  "palines/plugins/sharing/ui/share-button.tsx",
  "palines/plugins/sharing/ui/share-dialog.tsx",
  "palines/plugins/sharing/ui/share-menu-item.tsx",
  "palines/plugins/sharing/ui/share-menu-surface.tsx",
  "palines/plugins/sharing/ui/shared-badge.tsx",
  "palines/plugins/sharing/ui/transcript-messages.tsx",
  "palines/plugins/sharing/ui/shared-page.tsx",
  "app/(chat)/share/[id]/page.tsx",
];

const sharingItem = definePluginItem(
  {
    name: "sharing",
    registryDependencies: [
      "breadcrumb",
      "button",
      "dialog",
      "dropdown-menu",
      "message-scroller",
      "popover",
      "tooltip",
    ],
    dependencies: [
      "@tanstack/react-query",
      "@trpc/server",
      "drizzle-orm",
      "lucide-react",
      "sonner",
    ],
    description: "Share read-only conversations with revocable public access",
    files: sharingFiles.map((file) => ({
      path: file.startsWith("palines/plugins/sharing/")
        ? `src/plugins/sharing/src/${file.slice("palines/plugins/sharing/".length)}`
        : `src/plugins/sharing/adapters/${file}`,
      target: `~/${file}`,
      type: "registry:file" as const,
    })),
  },
  {
    uiBase: "base",
  }
);
const sharingDefinition = sharingItem.meta.palines;
export { sharingItem, sharingFiles, sharingDefinition };
