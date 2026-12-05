import { installedAuth } from "@/palines/generated/installed-auth";
import type { AuthenticationIntegration } from "@/palines/core/authentication/contracts";
import { selectIntegration } from "@/palines/core/installation/select";

export const authentication: AuthenticationIntegration = selectIntegration(
  "authentication",
  installedAuth
) ?? {
  plugins: [],
  trustedOrigins: [],
  isAuthRoute: () => false,
};
