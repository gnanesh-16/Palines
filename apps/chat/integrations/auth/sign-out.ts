import { installedSignOutHandlers } from "@/palines/generated/installed-sign-out";
import { selectIntegration } from "@/palines/core/installation/select";

const pluginSignOut = selectIntegration("sign out", installedSignOutHandlers);
export const signOutWithPlugin = async (): Promise<boolean> =>
  pluginSignOut ? await pluginSignOut() : false;
