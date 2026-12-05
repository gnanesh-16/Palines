import { installedUploads } from "@/palines/generated/installed-uploads";
import type { AttachmentUploadIntegration } from "@/palines/core/installation/contracts";
import { selectIntegration } from "@/palines/core/installation/select";

export const attachmentUploads: AttachmentUploadIntegration = selectIntegration(
  "attachment uploads",
  installedUploads
) ?? {
  useUploads: () => ({
    enabled: false,
    busy: false,
    uploadQueue: [],
    errors: [],
    enqueue: async () => {
      await Promise.reject(new Error("Attachment uploads are not installed."));
    },
  }),
};
