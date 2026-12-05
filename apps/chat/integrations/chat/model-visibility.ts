import { installedModelVisibility } from "@/palines/generated/installed-model-visibility";
import type { ModelVisibility } from "@/palines/core/installation/contracts";
import { selectIntegration } from "@/palines/core/installation/select";

// Select the hook at module scope: never iterate over hooks during a render.
export const useModelVisibility: ModelVisibility =
  selectIntegration("model visibility", installedModelVisibility) ??
  ((defaultEnabledIds) => defaultEnabledIds);
