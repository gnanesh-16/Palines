import { installedSignedOutScreens } from "@/palines/generated/installed-signed-out";
import { selectIntegration } from "@/palines/core/installation/select";

export const SignedOutScreen = selectIntegration(
  "signed-out screen",
  installedSignedOutScreens
);
