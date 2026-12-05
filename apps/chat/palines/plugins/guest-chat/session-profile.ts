import type { SessionProfile } from "@/palines/core/session/contracts";
import { authenticateDisposableGuest } from "./guest-auth";
import { resolveGuestModel } from "./guest-model";
import { GUEST_INSTRUCTIONS } from "./guest-policy";

const guestSessionProfile = {
  authenticator: "palines-disposable-guest",
  authenticate: authenticateDisposableGuest,
  toolNames: new Set<string>(),
  specialists: false,
  resolveModel: resolveGuestModel,
  instructions: GUEST_INSTRUCTIONS,
} satisfies SessionProfile;

export default guestSessionProfile;
