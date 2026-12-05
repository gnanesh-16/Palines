import type { ReactNode } from "react";
import { installedAuthenticationForms } from "@/palines/generated/installed-auth-ui";
import type { AuthenticationUi } from "@/palines/core/authentication/contracts";
import { selectIntegration } from "@/palines/core/installation/select";

export const AuthenticationForm: AuthenticationUi["Form"] =
  selectIntegration("authentication form", installedAuthenticationForms) ??
  (({ children }): ReactNode => children);
