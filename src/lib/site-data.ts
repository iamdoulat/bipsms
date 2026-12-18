export type Language = "en" | "bn";

export interface NavItem {
  label: string;
  labelBn: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Features", labelBn: "ফিচারসমূহ", href: "/#features" },
  { label: "Channels", labelBn: "চ্যানেল", href: "/#channels" },
  { label: "FAQ", labelBn: "প্রশ্নোত্তর", href: "/#faq" },
  { label: "Pricing", labelBn: "মূল্য", href: "/pricing" },
  { label: "Contact", labelBn: "যোগাযোগ", href: "/contact" },
  { label: "API", labelBn: "এপিআই", href: "/api" },
  { label: "Status", labelBn: "স্ট্যাটাস", href: "/status" },
  { label: "MCP", labelBn: "এমসিপি", href: "/mcp" },
];

export const EXTERNAL_LINKS = {
  login: "https://my.bipsms.com/login",
  register: "https://my.bipsms.com/register",
  androidApk: "https://my.bipsms.com/mobile-app/android/download",
  legacyApk: "https://swiy.io/smswayapk",
  userGuide: "https://swiy.io/smswayguide",
  wooPlugin: "https://swiy.so/smswayplugin",
  pabblyApp: "https://swiy.so/pabbly",
  facebook: "https://www.facebook.com/bipsms/",
  x: "https://x.com/mddoulat2",
  instagram: "https://www.instagram.com/mddoulat2",
  linkedin: "https://www.linkedin.com/company/bipsmsbd",
  whatsapp: "https://wa.me/17863618047?text=Hello%20BipSMS",
};

export const CONTACT_INFO = {
  salesEmail: "sales@bipsms.com",
  supportEmail: "support@bipsms.com",
  primaryPhone: "+1 786 361 8047",
  secondaryPhone: "+1 (438) 300-9894",
  hours: "Monday to Friday, 9 AM to 5 PM GMT",
  address: "11355 rue James Morrice, Montréal, Québec H3M 2E6, Canada",
  tawkPropertyId: process.env.NEXT_PUBLIC_TAWK_PROPERTY_ID ?? "61f95b8f9bd1f31184da6ae4",
  tawkWidgetId: process.env.NEXT_PUBLIC_TAWK_WIDGET_ID ?? "1fqr0rbhv",
};

export interface ChannelItem {
  id: string;
  name: string;
  description: string;
  badge?: string;
  /** Reference channel family used for the icon tint. */
  channel: string;
  /** lucide-react icon name. */
  icon: string;
  /** Grid spans, mirroring the reference `--span-*` custom properties. */
  span: { phone: number; tablet: number; desktop: number };
}

/** Reference channel palette (my.bipsms.com `channelColor`). */
export const CHANNEL_COLORS: Record<string, string> = {
  telegram: "#0ea5e9",
  facebook: "#1877f2",
  instagram: "#e4405f",
  sms: "var(--info)",
  waba: "var(--success)",
  wa: "var(--warning)",
  widget: "#7c3bed",
  email: "#737373",
};

export const CHANNELS: ChannelItem[] = [
  {
    id: "android-sms",
    name: "SMS/MMS via Android",
    description: "Texts and picture messages (MMS) through the SIM cards in your own phones.",
    channel: "sms",
    icon: "Smartphone",
    span: { phone: 1, tablet: 1, desktop: 1 },
  },
  {
    id: "sms-providers",
    name: "SMS Providers",
    description: "Connect your own SMS provider, sender IDs or SMPP carrier.",
    channel: "sms",
    icon: "Send",
    span: { phone: 1, tablet: 1, desktop: 1 },
  },
  {
    id: "waba",
    name: "WABA",
    description: "Official templates and rich conversations.",
    channel: "waba",
    icon: "MessageSquareText",
    span: { phone: 1, tablet: 1, desktop: 1 },
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    description: "Pair your own number for team conversations.",
    channel: "wa",
    icon: "MessageCircle",
    span: { phone: 1, tablet: 1, desktop: 1 },
  },
  {
    id: "telegram",
    name: "Telegram",
    description: "Bots, accounts and Business chats in the same inbox.",
    channel: "telegram",
    icon: "Send",
    span: { phone: 1, tablet: 1, desktop: 1 },
  },
  {
    id: "facebook",
    name: "Facebook",
    description: "Page messages and comments in the same inbox.",
    channel: "facebook",
    icon: "Facebook",
    span: { phone: 1, tablet: 1, desktop: 1 },
  },
  {
    id: "instagram",
    name: "Instagram",
    description: "Direct messages and comments in the same inbox.",
    channel: "instagram",
    icon: "Instagram",
    span: { phone: 1, tablet: 1, desktop: 1 },
  },
  {
    id: "x",
    name: "X (Twitter)",
    description: "Direct messages and replies from your X account.",
    channel: "sms",
    icon: "AtSign",
    span: { phone: 1, tablet: 1, desktop: 1 },
  },
  {
    id: "threads",
    name: "Threads",
    description: "Public replies and mentions on your Threads profile.",
    channel: "sms",
    icon: "AtSign",
    span: { phone: 1, tablet: 1, desktop: 1 },
  },
  {
    id: "tiktok",
    name: "TikTok",
    description: "Direct messages from your TikTok business account.",
    channel: "sms",
    icon: "Music2",
    span: { phone: 1, tablet: 1, desktop: 1 },
  },
  {
    id: "google-business",
    name: "Google Business",
    description: "Customer reviews from your Google Business Profile.",
    channel: "sms",
    icon: "Star",
    span: { phone: 1, tablet: 1, desktop: 1 },
  },
  {
    id: "email",
    name: "Email",
    description: "Your own mailboxes, in the same inbox.",
    channel: "email",
    icon: "Mail",
    span: { phone: 1, tablet: 1, desktop: 1 },
  },
  {
    id: "website-widget",
    name: "Website Widget",
    description: "Answer website visitors from your workspace.",
    channel: "widget",
    icon: "Globe",
    span: { phone: 1, tablet: 1, desktop: 1 },
  },
];

export interface WorksWithItem {
  name: string;
  logo: string;
  logoDark?: string;
}

export const WORKS_WITH: WorksWithItem[] = [
  { name: "ChatGPT", logo: "/images/works-with/chatgpt.svg", logoDark: "/images/works-with/chatgpt-dark.svg" },
  { name: "Claude", logo: "/images/works-with/claude.svg" },
  { name: "Cursor", logo: "/images/works-with/cursor.svg", logoDark: "/images/works-with/cursor-dark.svg" },
  { name: "AI Agents", logo: "/images/works-with/ai-agents.svg" },
  { name: "Chrome", logo: "/images/works-with/chrome.svg" },
  { name: "Edge", logo: "/images/works-with/edge.svg" },
  { name: "Brave", logo: "/images/works-with/brave.svg" },
  { name: "EmDash", logo: "/integration-logos/emdash.svg" },
  { name: "Perfex CRM", logo: "/integration-logos/perfex.svg" },
  { name: "WHMCS", logo: "/integration-logos/whmcs.svg" },
  { name: "WordPress", logo: "/integration-logos/wordpress.svg" },
  { name: "WooCommerce", logo: "/integration-logos/woocommerce.svg" },
  { name: "Shopify", logo: "/integration-logos/shopify.svg" },
];

export interface StepItem {
  num: string;
  title: string;
  description: string;
}

export const INBOX_STEPS: StepItem[] = [
  {
    num: "01",
    title: "Assign and Hand Off",
    description: "Give each conversation an owner and hand it to the right team.",
  },
  {
    num: "02",
    title: "Private Notes and Mentions",
    description: "Keep your team in context with notes only they can see.",
  },
  {
    num: "03",
    title: "SLAs and Priorities",
    description: "See what needs an answer next and keep your response targets in view.",
  },
  {
    num: "04",
    title: "Every Channel in One Thread",
    description: "Follow the conversation without switching tools.",
  },
];

export const FLOWS_STEPS: StepItem[] = [
  {
    num: "01",
    title: "Start From Any Message",
    description: "Start a flow from an inbound message, keyword or tag.",
  },
  {
    num: "02",
    title: "Branch on What Matters",
    description: "Choose the next step from contact details and conditions.",
  },
  {
    num: "03",
    title: "Wait, Then Follow Up",
    description: "Make room between messages and follow up at the right time.",
  },
  {
    num: "04",
    title: "Send Campaigns That Learn",
    description: "Compare two versions and track which one connects.",
  },
];

export const AI_STEPS: StepItem[] = [
  {
    num: "01",
    title: "Suggests the Next Reply",
    description: "One click drafts an answer from the thread.",
  },
  {
    num: "02",
    title: "Summarizes Long Threads",
    description: "Catch up on the details before you reply.",
  },
  {
    num: "03",
    title: "Translates Both Ways",
    description: "Read and reply across languages.",
  },
  {
    num: "04",
    title: "Builds Flows From a Sentence",
    description: "Describe a workflow and review the generated draft.",
  },
];

export const DATA_STEPS: StepItem[] = [
  {
    num: "01",
    title: "Your Own Numbers",
    description:
      "Use your own connections on SMS, WABA, WhatsApp, Facebook, Instagram, Telegram, Email and Website Widget.",
  },
  {
    num: "02",
    title: "Your Own Keys",
    description: "Connect your own accounts and keep control of your credentials.",
  },
  {
    num: "03",
    title: "Export Anytime",
    description: "Download your contacts, conversations and account data whenever you want.",
  },
  {
    num: "04",
    title: "Private Workspaces",
    description:
      "Each workspace is sealed off from every other. Delete it and the data goes with it.",
  },
];

export const HIGHLIGHT_FEATURES = [
  {
    tag: "Flows",
    href: "/#flows",
    title: "Answer on Autopilot",
    description: "Keywords, buttons and waits, built on a canvas.",
  },
  {
    tag: "Campaigns",
    href: "/#flows",
    title: "Send the Version That Wins",
    description: "Compare campaign versions with live results.",
  },
  {
    tag: "AI",
    href: "/#ai",
    title: "Reply in One Click",
    description: "Draft an answer from the conversation with AI.",
  },
];

export const PLAIN_FEATURES = [
  {
    title: "Contacts and Segments",
    description: "Organize contacts with tags, groups and custom fields.",
  },
  {
    title: "Drip Sequences",
    description: "Follow up with a series of messages over time.",
  },
  {
    title: "Scheduled Messages",
    description: "Send when the moment is right.",
  },
  {
    title: "Developer API and Webhooks",
    description: "Connect your tools with scoped tokens and signed events.",
  },
  {
    title: "Team Roles and Permissions",
    description: "Give each teammate the access they need.",
  },
  {
    title: "Link Tracking",
    description: "See which campaign links your customers open.",
  },
];

export interface PricingPlan {
  name: string;
  price: string;
  period?: string;
  description: string;
  cta: string;
  popular?: boolean;
  specs: {
    contacts: string;
    channels: string;
    members: string;
    smsPerMonth: string;
    credits: string;
  };
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "Free",
    price: "Free",
    description: "Try the basics at no cost.",
    cta: "Get Started Free",
    specs: {
      contacts: "10",
      channels: "10",
      members: "Owner only",
      smsPerMonth: "50",
      credits: "5",
    },
  },
  {
    name: "Starter",
    price: "$5",
    period: "/month",
    description: "For small teams sending real volume.",
    cta: "Get Started",
    specs: {
      contacts: "5,000",
      channels: "All",
      members: "2",
      smsPerMonth: "5,000",
      credits: "100",
    },
  },
  {
    name: "Pro",
    price: "$10",
    period: "/month",
    description: "Everything a growing support team needs.",
    cta: "Get Started",
    popular: true,
    specs: {
      contacts: "20,000",
      channels: "All",
      members: "10",
      smsPerMonth: "20,000",
      credits: "500",
    },
  },
  {
    name: "Enterprise",
    price: "$30",
    period: "/month",
    description: "Unlimited scale and long-term audit retention.",
    cta: "Get Started",
    specs: {
      contacts: "Unlimited",
      channels: "All",
      members: "Unlimited",
      smsPerMonth: "Unlimited",
      credits: "2,000",
    },
  },
];

export const FAQS = [
  {
    q: "Which channels can I use?",
    a: "Connect SMS, WABA, WhatsApp, Facebook, Instagram, Telegram, Email and Website Widget through your workspace.",
  },
  {
    q: "Do I need a phone?",
    a: "An Android phone is needed to send through its SIM cards.",
  },
  {
    q: "How does billing work?",
    a: "You pick a plan, and sending uses credits. See the pricing section for what each plan includes.",
  },
  {
    q: "Can my team share the inbox?",
    a: "Yes. Messenger is a shared inbox where you invite teammates, give them roles, and assign, reply to, and resolve conversations together.",
  },
  {
    q: "Can I bring my own WABA account?",
    a: "Yes. Connect your WABA account with its access token, then manage templates and send from the same inbox.",
  },
  {
    q: "Is there an API?",
    a: "Yes. A REST API with scoped keys lets you send messages from your backend, and signed webhooks tell you when something happens.",
  },
];

export const FEATURE_AREAS = [
  {
    area: "Omnichannel Messaging",
    items: [
      "SMS & MMS via Android SIM Gateway",
      "SMPP & Custom SMS Provider Routing",
      "WhatsApp Business API (WABA) Templates",
      "WhatsApp QR Pairing",
      "Telegram Bots & Business Chats",
      "Facebook Page Messages & Comments",
      "Instagram DMs & Story Replies",
      "X (Twitter) DMs & Replies",
      "Threads Replies & Mentions",
      "TikTok Business Direct Messages",
      "Google Business Profile Reviews",
    ],
  },
  {
    area: "Shared Messenger Inbox",
    items: [
      "Unified Cross-Channel Threads",
      "Conversation Assignment & Handoff",
      "Internal Private Notes & @Mentions",
      "SLA Timers & Priority Queues",
      "Custom Labels & Status Filters",
      "Saved Quick Replies",
      "Typing & Read Receipts",
      "Contact Profile Sidebar",
      "USSD & Android Notification Triggers",
      "Multi-SIM Smart Device Selection",
    ],
  },
  {
    area: "Flows & Campaigns",
    items: [
      "Visual Node-Based Flow Builder",
      "Inbound Keyword & Tag Triggers",
      "Conditional Branching & Delays",
      "A/B Campaign Split Testing",
      "Bulk Broadcasts & Throttling",
      "Drip Follow-up Sequences",
      "Scheduled Message Queues",
      "Link Click & Conversion Tracking",
      "Auto-Response Actions",
      "OTP Verification Flows",
    ],
  },
  {
    area: "AI & MCP",
    items: [
      "One-Click AI Reply Suggestions",
      "Long Thread Summarization",
      "Two-Way Auto Translation",
      "Natural-Language Flow Generation",
      "Model Context Protocol (MCP) Server",
      "Claude & ChatGPT Workspace Connector",
      "Cursor & AI Agent Tooling",
      "Tone & Context Awareness",
      "Knowledge-Grounded Drafts",
      "Human-in-the-Loop Approval",
    ],
  },
  {
    area: "Contacts & CRM",
    items: [
      "Unlimited Custom Fields",
      "Dynamic Segments & Lists",
      "Tagging & Lifecycle Stages",
      "CSV / JSON Import & Export",
      "Duplicate Detection & Merge",
      "Opt-In & Unsubscribe Management",
      "WooCommerce Order Sync",
      "Shopify & WordPress Plugins",
      "Perfex CRM & WHMCS Integrations",
      "Pabbly & Zapier Webhooks",
    ],
  },
  {
    area: "Developer & Security",
    items: [
      "Scoped REST API Keys",
      "Signed Inbound & Delivery Webhooks",
      "Role-Based Access Control (RBAC)",
      "Isolated Private Workspaces",
      "Full Data Export Anytime",
      "Audit Logs & Activity Trail",
      "Bring Your Own Numbers & Keys",
      "Android APK v3.11.0 Gateway",
      "Browser Extension Support",
      "99.9% Uptime SLA Monitoring",
    ],
  },
];

export const COPY = {
  en: {
    signIn: "Sign In",
    getStarted: "Get Started",
    heroTitle: "Every Customer Conversation, on Every Channel.",
    heroSub:
      "BipSMS is an omnichannel messaging platform: Connect with customers on SMS, RCS, WABA, WhatsApp, Telegram, Facebook, Instagram, Threads, X.com, Tiktok, Google Business, YouTube, Slack, Email, Website Widget, Web Push, Phone Bridge, GSM Modems and Calls.",
    seePricing: "See Pricing",
    channelsPennant: "Channels",
    channelsTitle: "Meet Customers Where They Already Are",
    channelsSub: "Every channel lands in the same inbox, flows and reports.",
    inboxPennant: "Shared Inbox",
    inboxTitle: "One Inbox Your Whole Team Will Love",
    inboxSub: "Every conversation from every channel, with the tools to answer fast.",
    flowsPennant: "Flows",
    flowsTitle: "Automate the Busywork",
    flowsSub: "Build flows on a canvas: triggers, conditions, waits and replies.",
    featuresPennant: "Features",
    featuresTitle: "Everything You Need to Run Conversations",
    featuresSub: "Tools your team will use every day, already built in.",
    aiPennant: "AI",
    aiTitle: "An AI Teammate That Knows Your Business",
    aiSub:
      "Drafts replies, summarizes long threads and translates every message, with your team in control.",
    dataPennant: "Own Your Data",
    dataTitle: "Your Numbers, Your Keys, Your Data",
    dataSub: "Send from accounts you already own and take your data with you anytime.",
    pricingPennant: "Pricing",
    pricingTitle: "Plans for Every Stage",
    pricingSub: "Start free. Upgrade when you need more channels, seats or volume.",
    faqPennant: "Questions",
    faqTitle: "Frequently Asked Questions",
    mcpTitle: "Your Workspace, Connected to AI",
    mcpSub: "Bring contacts, conversations and messaging tools into Claude and ChatGPT with MCP.",
    mcpCta: "Explore MCP",
    finalTitle: "Start Sending in Minutes",
    finalSub: "Bring your customer conversations together with BipSMS.",
    createAccount: "Create Account",
    talkToSales: "Talk to Sales",
  },
  bn: {
    signIn: "সাইন ইন",
    getStarted: "শুরু করুন",
    heroTitle: "প্রতিটি গ্রাহকের কথোপকথন, প্রতিটি চ্যানেলে।",
    heroSub:
      "BipSMS একটি অমনিচ্যানেল মেসেজিং প্ল্যাটফর্ম: SMS, RCS, WABA, WhatsApp, Telegram, Facebook, Instagram, Threads, X.com, TikTok, Google Business, Email এবং Website Widget-এ গ্রাহকদের সাথে যুক্ত হোন।",
    seePricing: "মূল্য দেখুন",
    channelsPennant: "চ্যানেল",
    channelsTitle: "গ্রাহকরা যেখানে আছেন, সেখানেই পৌঁছান",
    channelsSub: "প্রতিটি চ্যানেল একই ইনবক্স, ফ্লো এবং রিপোর্টে যুক্ত হয়।",
    inboxPennant: "শেয়ার্ড ইনবক্স",
    inboxTitle: "একটি ইনবক্স যা আপনার পুরো টিম ভালোবাসবে",
    inboxSub: "প্রতিটি চ্যানেলের কথোপকথন এক জায়গায়, দ্রুত উত্তর দেওয়ার সব টুলসহ।",
    flowsPennant: "ফ্লো",
    flowsTitle: "অটোমেশনে কাজ সহজ করুন",
    flowsSub: "ক্যানভাসে ফ্লো তৈরি করুন: ট্রিগার, শর্ত, অপেক্ষা এবং রিপ্লাই।",
    featuresPennant: "ফিচারসমূহ",
    featuresTitle: "কথোপকথন পরিচালনার জন্য প্রয়োজনীয় সবকিছু",
    featuresSub: "আপনার টিমের প্রতিদিন ব্যবহারের সব টুল আগেই তৈরি আছে।",
    aiPennant: "এআই",
    aiTitle: "একটি এআই টিমমেট যা আপনার ব্যবসা বোঝে",
    aiSub: "রিপ্লাই ড্রাফট করে, দীর্ঘ থ্রেড সংক্ষেপ করে এবং অনুবাদ করে — আপনার নিয়ন্ত্রণে।",
    dataPennant: "নিজের ডেটা",
    dataTitle: "আপনার নম্বর, আপনার কী, আপনার ডেটা",
    dataSub: "নিজের অ্যাকাউন্ট থেকে পাঠান এবং যেকোনো সময় ডেটা এক্সপোর্ট করুন।",
    pricingPennant: "মূল্য",
    pricingTitle: "প্রতিটি ধাপের জন্য প্ল্যান",
    pricingSub: "বিনামূল্যে শুরু করুন। প্রয়োজন বাড়লে আপগ্রেড করুন।",
    faqPennant: "প্রশ্নোত্তর",
    faqTitle: "সচরাচর জিজ্ঞাসিত প্রশ্ন",
    mcpTitle: "আপনার ওয়ার্কস্পেস, এআই-এর সাথে যুক্ত",
    mcpSub: "MCP-এর মাধ্যমে Claude এবং ChatGPT-তে কন্টাক্ট ও মেসেজিং টুল আনুন।",
    mcpCta: "MCP দেখুন",
    finalTitle: "কয়েক মিনিটেই পাঠানো শুরু করুন",
    finalSub: "BipSMS-এর মাধ্যমে আপনার সব গ্রাহক কথোপকথন একত্রিত করুন।",
    createAccount: "অ্যাকাউন্ট তৈরি করুন",
    talkToSales: "সেলসের সাথে কথা বলুন",
  },
};
