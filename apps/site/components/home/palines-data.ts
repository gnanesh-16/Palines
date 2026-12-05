export type HomeView =
  | "home"
  | "features"
  | "usecases"
  | "integrations"
  | "contact";

export interface NavItem {
  readonly view: Exclude<HomeView, "home">;
  readonly label: string;
  readonly href: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { view: "features", label: "Features", href: "#features" },
  { view: "usecases", label: "Use cases", href: "#usecases" },
  { view: "integrations", label: "Integrations", href: "#integrations" },
  { view: "contact", label: "Contact", href: "#contact" },
];

export type CapabilityIconId =
  | "chat"
  | "mail"
  | "pen"
  | "reply"
  | "calendar"
  | "card"
  | "bag"
  | "bell"
  | "plug"
  | "shield";

export interface CapabilityItem {
  readonly id: CapabilityIconId;
  readonly label: string;
}

export const CAPABILITIES: readonly CapabilityItem[] = [
  { id: "chat", label: "Chats on WhatsApp and Telegram" },
  { id: "mail", label: "Reads your Gmail and Calendar" },
  { id: "pen", label: "Drafts replies in your voice" },
  { id: "reply", label: "Chases the thread you never answered" },
  { id: "calendar", label: "Preps you before every call" },
  { id: "card", label: "Cancels trials before they charge" },
  { id: "bag", label: "Books tables and orders things" },
  { id: "bell", label: "Reminds you at the right time" },
  { id: "plug", label: "Connects the apps you already use" },
  { id: "shield", label: "Asks before it acts, every time" },
];

export interface UseCaseItem {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export const USE_CASES: readonly UseCaseItem[] = [
  {
    number: "1",
    title: "Chase the invoice.",
    description:
      "Say “chase the Acme invoice,” and Palines follows up, then nudges again with your OK.",
  },
  {
    number: "2",
    title: "Prep the call.",
    description:
      "Ask for a brief before a meeting and it pulls the thread, the notes and the open questions.",
  },
  {
    number: "3",
    title: "Cancel the trial.",
    description:
      "Hand it the sign-up email. It finds the plan, asks first, then cancels before you are charged.",
  },
  {
    number: "4",
    title: "The things you repeat.",
    description:
      "Weekly updates, follow-ups, bookings. Save one as a routine and Palines reruns it each time.",
  },
];

export interface ContactChannel {
  readonly id: "whatsapp" | "telegram";
  readonly name: string;
  readonly detail: string;
  readonly toastMessage: string;
}

export const CONTACT_CHANNELS: readonly ContactChannel[] = [
  {
    id: "whatsapp",
    name: "WhatsApp",
    detail: "+1 (650) 839-9703",
    toastMessage: "WhatsApp link goes here",
  },
  {
    id: "telegram",
    name: "Telegram",
    detail: "Chat with Palines",
    toastMessage: "Telegram link goes here",
  },
];

export type IntegrationId =
  | "gmail"
  | "google-calendar"
  | "google-drive"
  | "google-docs"
  | "google-sheets"
  | "google-slides"
  | "google-tasks"
  | "github"
  | "linkedin"
  | "slack"
  | "notion"
  | "linear"
  | "airtable"
  | "zoom"
  | "whatsapp"
  | "telegram";

export interface IntegrationItem {
  readonly id: IntegrationId;
  readonly name: string;
  readonly category: string;
}

export const INTEGRATIONS: readonly IntegrationItem[] = [
  { id: "gmail", name: "Gmail", category: "Email" },
  { id: "google-calendar", name: "Google Calendar", category: "Calendar" },
  { id: "google-drive", name: "Google Drive", category: "File Storage" },
  { id: "google-docs", name: "Google Docs", category: "Documents" },
  { id: "google-sheets", name: "Google Sheets", category: "Data & Analytics" },
  { id: "google-slides", name: "Google Slides", category: "Presentations" },
  { id: "google-tasks", name: "Google Tasks", category: "Tasks" },
  { id: "github", name: "GitHub", category: "Developer" },
  { id: "linkedin", name: "LinkedIn", category: "Social" },
  { id: "slack", name: "Slack", category: "Messaging" },
  { id: "notion", name: "Notion", category: "Knowledge" },
  { id: "linear", name: "Linear", category: "Project Management" },
  { id: "airtable", name: "Airtable", category: "Data & Analytics" },
  { id: "zoom", name: "Zoom", category: "Meetings" },
  { id: "whatsapp", name: "WhatsApp", category: "Messaging" },
  { id: "telegram", name: "Telegram", category: "Messaging" },
];

export interface ChangelogRow {
  readonly date: string;
  readonly title: string;
  readonly more?: string;
  readonly version: string;
}

export const LATEST_RELEASE = {
  dateLabel: "Latest · Dec 2",
  version: "v0.9.0",
  title: "A real home: dashboard, chat and models",
} as const;

export const CHANGELOG_ROWS: readonly ChangelogRow[] = [
  {
    date: "Nov 28",
    title: "Approvals: nothing sends without your OK",
    more: "+1 more",
    version: "v0.8.0",
  },
  {
    date: "Nov 24",
    title: "Scheduled routines and the morning brief",
    version: "v0.7.0",
  },
  {
    date: "Nov 21",
    title: "Memory that survives every chat",
    more: "+2 more",
    version: "v0.6.0",
  },
  {
    date: "Nov 18",
    title: "Telegram joins WhatsApp",
    version: "v0.5.0",
  },
  {
    date: "Nov 14",
    title: "Connect Gmail and Calendar",
    more: "+2 more",
    version: "v0.4.0",
  },
  {
    date: "Nov 10",
    title: "First message answered",
    version: "v0.1.0",
  },
];

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

export const FAQS: readonly FaqItem[] = [
  {
    question: "How do I start?",
    answer:
      "Message Palines on WhatsApp or Telegram and ask for something. Connect the apps you want it to use.",
  },
  {
    question: "Is it for work or personal stuff?",
    answer:
      "Both. Client calls, follow-ups and invoices, plus refunds and bookings.",
  },
  {
    question: "What can Palines handle for me?",
    answer:
      "Replies drafted in your voice, scheduling and reminders, follow-ups, bookings, refunds and everyday tasks across your chats.",
  },
  {
    question: "Which apps does Palines connect to?",
    answer:
      "WhatsApp, Telegram, Gmail, Google Calendar, Google Drive, Slack, Notion, GitHub and more - you choose what to connect.",
  },
  {
    question: "Can it make mistakes?",
    answer:
      "Yes. That is why it checks with you first on the things that matter.",
  },
  {
    question: "What does it cost?",
    answer: "Pricing is not set yet. This page is a preview.",
  },
];
