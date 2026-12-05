import { createStorageAdapter as installed } from "@/palines/providers/storage";

export const createStorageAdapter = (
  ...options: Parameters<typeof installed>
) => installed(...options);
