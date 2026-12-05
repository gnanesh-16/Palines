import registryPackage from "../../../package.json";

import { definePluginItem } from "../define-item";

// Canonical upload implementation; apps/chat contains installed demo copies.
const attachmentUploadFiles = [
  "palines/plugins/attachment-uploads/controls.tsx",
  "palines/plugins/attachment-uploads/uploads.ts",
  "palines/plugins/attachment-uploads/upload.ts",
  "palines/plugins/attachment-uploads/upload-prep.ts",
  "app/(chat)/api/files/upload/route.ts",
  "palines/plugins/attachment-uploads/routes/upload.ts",
  "palines/plugins/attachment-uploads/chat-ui.ts",
];

const attachmentUploadsItem = definePluginItem(
  {
    dependencies: [
      "lucide-react",
      "sonner",
      `browser-image-compression@${registryPackage.devDependencies["browser-image-compression"]}`,
    ],
    description:
      "User attachment picker, camera, paste/drop, preprocessing and upload endpoint",
    files: attachmentUploadFiles.map((file) => ({
      path: file.startsWith("palines/plugins/attachment-uploads/")
        ? `src/plugins/attachment-uploads/src/${file.slice("palines/plugins/attachment-uploads/".length)}`
        : `src/plugins/attachment-uploads/adapters/${file}`,
      target: `~/${file}`,
      type: "registry:file",
    })),
    name: "attachment-uploads",
  },
  {
    uiBase: "base",
    requiresStorage: true,
  }
);
export { attachmentUploadFiles, attachmentUploadsItem };
