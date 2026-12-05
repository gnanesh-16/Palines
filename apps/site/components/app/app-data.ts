export interface ChatModel {
  readonly label: string;
  readonly tag: string;
  readonly desc: string;
}

export interface ChatMessage {
  readonly r: "u" | "a";
  readonly t: string;
  readonly m?: string;
}

export interface ChatThread {
  readonly id: string;
  readonly title: string;
  readonly day: number;
  readonly msgs: readonly ChatMessage[];
}

export interface WorkspaceState {
  readonly model: number;
  readonly chats: readonly ChatThread[];
  readonly cur: string | null;
}

export const STORAGE_KEY = "palines-cj-v2";

export const MODELS: readonly ChatModel[] = [
  {
    label: "GPT-5 nano",
    tag: "openai/gpt-5-nano",
    desc: "Fastest, for everyday tasks",
  },
  {
    label: "GPT-5 mini",
    tag: "openai/gpt-5-mini",
    desc: "Balanced speed and quality",
  },
  {
    label: "GPT-5",
    tag: "openai/gpt-5",
    desc: "Most capable OpenAI model",
  },
  {
    label: "Claude Sonnet 4.5",
    tag: "anthropic/claude-sonnet-4.5",
    desc: "Strong reasoning and writing",
  },
  {
    label: "Gemini 2.5 Flash",
    tag: "google/gemini-2.5-flash",
    desc: "Fast Google model",
  },
];

export const createSeedState = (): WorkspaceState => ({
  model: 0,
  chats: [
    {
      id: "c1",
      title: "Chase the Acme invoice",
      day: 0,
      msgs: [
        { r: "u", t: "Draft a follow-up for the Acme invoice" },
        {
          r: "a",
          t: "Here is a polite follow-up you can send:\n\nHi Priya, hope you are well. A quick nudge on invoice INV-2041 for 48,000, sent on the 18th. Could you confirm when payment is scheduled? Happy to resend the invoice or share a payment link if that helps.\n\nWant me to adjust the tone or shorten it?",
          m: "openai/gpt-5-nano",
        },
      ],
    },
    {
      id: "c2",
      title: "Weekend trip to Coorg",
      day: 1,
      msgs: [
        { r: "u", t: "Plan a weekend in Coorg" },
        {
          r: "a",
          t: "A simple two-day plan:\n\n- Day 1: drive up early, Abbey Falls before lunch, coffee estate walk in the afternoon, sunset at Raja Seat\n- Day 2: Dubare elephant camp in the morning, Tibetan monastery at Bylakuppe on the way back\n\nStay near Madikeri town so food and fuel are easy. Want me to shortlist stays?",
          m: "openai/gpt-5-nano",
        },
      ],
    },
  ],
  cur: null,
});

export const dayLabel = (day: number): string => {
  if (day === 0) {
    return "Today";
  }
  if (day === 1) {
    return "Yesterday";
  }
  return "Previous 7 days";
};

export const replyFor = (query: string): string => {
  const lower = query.toLowerCase();
  if (/invoice|payment|bill/u.test(lower)) {
    return "Here is a follow-up draft:\n\nHi, hope you are well. A quick nudge on the pending invoice. Could you confirm when payment is scheduled? I can resend the invoice or share a payment link if that helps.\n\nWant it shorter or more formal?";
  }
  if (/email|reply|draft/u.test(lower)) {
    return "Here is a draft in your voice:\n\nHi, thanks for the note. I have seen this and will come back with a proper answer by tomorrow evening. If anything is urgent before then, WhatsApp me.\n\nSay the word and I will tighten it up.";
  }
  if (/schedule|meeting|calendar|tomorrow/u.test(lower)) {
    return "Your day so far:\n\n- 10:00 standup, 30 min\n- 13:00 lunch with Arjun\n- 16:30 call with the design team\n\nThe 16:30 call clashes with nothing, so you are clear. Want me to block focus time in the morning?";
  }
  if (/trip|travel|plan|coorg|flight|hotel/u.test(lower)) {
    return "A quick plan:\n\n- Leave early Saturday, back Sunday night\n- Book the stay first, weekend places go fast\n- Keep Sunday light so the drive back is relaxed\n\nWant me to shortlist options and hold the best one for your yes?";
  }
  return "Got it. In this demo my replies are pre-written, but this is where Palines would think, use your connected apps, and come back with an answer or a draft. Nothing is ever sent without your approval.\n\nTry asking about an invoice, an email reply, your schedule, or a trip.";
};
