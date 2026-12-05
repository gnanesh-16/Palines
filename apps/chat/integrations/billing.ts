import { installedBilling } from "@/palines/generated/installed-billing";
import { composeBilling } from "@/palines/core/billing/compose";

// App-owned: select or wrap billing policy here. Sync preserves this file.
export const billing = composeBilling(installedBilling);
