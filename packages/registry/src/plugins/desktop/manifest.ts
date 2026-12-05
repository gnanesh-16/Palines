import { definePluginItem } from "../define-item";

const desktopFiles = [
  "palines/plugins/desktop/desktop-auth-client.ts",
  "palines/plugins/desktop/auth-form.tsx",
  "palines/plugins/desktop/auth-handler.tsx",
  "palines/plugins/desktop/auth-server.ts",
  "palines/plugins/desktop/auth-ui.tsx",
  "palines/plugins/desktop/bridge.ts",
  "palines/plugins/desktop/layout-ui.ts",
  "palines/plugins/desktop/navigation.ts",
  "palines/plugins/desktop/protocol.ts",
  "palines/plugins/desktop/device-login-page.tsx",
  "palines/plugins/desktop/device-login-route.tsx",
  "palines/plugins/desktop/electron-auth.ts",
  "palines/plugins/desktop/sign-out.ts",
  "app/(auth)/device-login/page.tsx",
];

const desktopItem = definePluginItem(
  {
    name: "desktop",
    icon: "setup/electron",
    description:
      "Electron authentication, browser handoff and renderer integration",
    dependencies: [
      "@better-auth/electron@1.6.2",
      "better-auth@1.6.2",
      "lucide-react",
      "sonner",
    ],
    files: desktopFiles.map((file) => ({
      path: file.startsWith("palines/plugins/desktop/")
        ? `src/plugins/desktop/src/${file.slice("palines/plugins/desktop/".length)}`
        : `src/plugins/desktop/adapters/${file}`,
      target: `~/${file}`,
      type: "registry:file" as const,
    })),
  },
  {
    uiBase: "base",
  }
);
const desktopDefinition = desktopItem.meta.palines;
export { desktopItem, desktopDefinition, desktopFiles };
