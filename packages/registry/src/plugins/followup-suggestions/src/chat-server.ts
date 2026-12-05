import { inArray } from "drizzle-orm";
import type { ChatServerIntegration } from "@/palines/core/chat/contracts";
import { eveFollowup } from "./followup-schema";

const followupChat = {
  onDeleteConversations: async (tx, { sessionIds }) => {
    if (sessionIds.length > 0) {
      await tx
        .delete(eveFollowup)
        .where(inArray(eveFollowup.sessionId, [...sessionIds]));
    }
  },
} satisfies ChatServerIntegration;

export default followupChat;
