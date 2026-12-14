export const contactEmail = "hello@arnoldroyai.com";

// Editable site settings. Set a value to replace the "not supplied yet" placeholder.
export const siteLinks: {
  linkedin: string | null;
  github: string | null;
  whatsapp: string | null;
  cv: string | null;
} = {
  linkedin: null,
  github: null,
  whatsapp: "https://wa.me/97156755342",
  cv: null, // e.g. "/Arnold_Roy_CV.pdf" after adding the file to /public
};
export const profileImage = "/images/arnold-roy-profile.jpg?v=2";
export const heroBadges = ["Python", "n8n", "Make", "OpenAI API", "REST APIs", "AI Agents"];
export const availability = "Remote · Freelance · Full-time · UAE relocation";
export const whatsappMessage =
  "Hi Arnold, I found your portfolio and would like to talk about an automation project.";

export type ProjectCategory =
  | "AI Agents"
  | "n8n & Automation"
  | "API Integrations"
  | "Business Solutions"
  | "AI Chatbots"
  | "Enterprise"
  | "Web Application";

export interface PortfolioProject {
  slug: string;
  title: string;
  category: ProjectCategory[];
  summary: string;
  description: string;
  technologies: string[];
  cover: string;
  coverAlt: string;
  status: "Portfolio demonstration" | "Enterprise engagement" | "Web application";
  githubUrl: string | null;
  demoUrl: string | null;
  problem: string;
  solution: string;
  architecture: { label: string; detail: string }[];
  workflow: string[];
  benefits: string[];
}

export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  "AI Agents",
  "n8n & Automation",
  "API Integrations",
  "Business Solutions",
  "AI Chatbots",
  "Enterprise",
  "Web Application",
];

export const projects: PortfolioProject[] = [
  {
    slug: "whatsapp-ai-agent",
    title: "AI WhatsApp Customer Support Agent",
    category: ["AI Agents", "n8n & Automation", "AI Chatbots"],
    summary:
      "A WhatsApp assistant that answers common questions, finds relevant information, and routes complex requests to a person.",
    description:
      "A portfolio demonstration of a customer support workflow that combines conversational AI with a controlled escalation path.",
    technologies: ["n8n", "OpenAI API", "WhatsApp Business API", "Webhooks"],
    cover: "/images/projects/whatsapp-support-agent.svg",
    coverAlt: "Illustrated WhatsApp customer support workflow with connected AI steps",
    status: "Portfolio demonstration",
    githubUrl: null,
    demoUrl: null,
    problem:
      "Teams can spend a large part of the day repeating the same answers while important or unusual requests wait in the queue.",
    solution:
      "A conversational assistant can handle routine questions from approved information and hand off sensitive or unclear requests to a human.",
    architecture: [
      { label: "WhatsApp", detail: "Customer message" },
      { label: "n8n", detail: "Routing and rules" },
      { label: "AI agent", detail: "Grounded response" },
      { label: "Human", detail: "Escalation when needed" },
    ],
    workflow: [
      "Receive the customer message through a WhatsApp webhook.",
      "Classify the request and retrieve relevant approved business information.",
      "Draft a concise answer and send it back through WhatsApp.",
      "Route uncertain or sensitive conversations to a support team member.",
    ],
    benefits: [
      "Faster replies to repeat questions",
      "A clear path to human support",
      "Consistent answers based on approved information",
    ],
  },
  {
    slug: "lead-generation-automation",
    title: "AI Lead Generation and CRM Automation",
    category: ["n8n & Automation", "API Integrations", "Business Solutions"],
    summary:
      "A workflow concept for capturing leads, enriching details, qualifying prospects, and updating a CRM automatically.",
    description:
      "A portfolio demonstration for reducing manual data entry between lead forms, enrichment tools, spreadsheets, and a CRM.",
    technologies: ["n8n", "OpenAI API", "Google Sheets", "CRM APIs"],
    cover: "/images/projects/lead-crm-automation.svg",
    coverAlt: "Lead records moving through an automated CRM qualification pipeline",
    status: "Portfolio demonstration",
    githubUrl: null,
    demoUrl: null,
    problem:
      "Lead details often arrive across multiple channels and need to be cleaned, qualified, and entered by hand.",
    solution:
      "A connected workflow can normalize incoming data, apply qualification rules, and create a reviewable CRM record.",
    architecture: [
      { label: "Lead source", detail: "Form or sheet" },
      { label: "n8n", detail: "Validate and enrich" },
      { label: "AI", detail: "Qualification summary" },
      { label: "CRM", detail: "Create or update record" },
    ],
    workflow: [
      "Capture a new lead and check that required fields are present.",
      "Normalize company and contact details, then remove duplicates.",
      "Apply qualification criteria and prepare a concise handoff summary.",
      "Update the CRM and flag records that need human review.",
    ],
    benefits: [
      "Cleaner lead records",
      "Less repetitive copying between tools",
      "A consistent qualification handoff",
    ],
  },
  {
    slug: "ai-voice-receptionist",
    title: "AI Voice Receptionist",
    category: ["AI Agents", "AI Chatbots", "Business Solutions"],
    summary:
      "A voice-agent concept for answering routine enquiries, collecting caller details, and helping with appointment requests.",
    description:
      "A portfolio demonstration of a voice-first reception flow with clear limits and a handoff for requests that need a person.",
    technologies: ["AI Voice", "LLMs", "APIs", "Webhooks"],
    cover: "/images/projects/voice-receptionist.svg",
    coverAlt: "Voice receptionist concept connecting a caller to an AI workflow",
    status: "Portfolio demonstration",
    githubUrl: null,
    demoUrl: null,
    problem:
      "Calls can arrive while a small team is busy, making it difficult to capture every enquiry and appointment request.",
    solution:
      "A voice assistant can collect basic details, answer approved questions, and pass callers to a person when context is missing.",
    architecture: [
      { label: "Caller", detail: "Voice request" },
      { label: "Voice layer", detail: "Speech in and out" },
      { label: "AI agent", detail: "Intent and response" },
      { label: "Business tools", detail: "Booking or handoff" },
    ],
    workflow: [
      "Welcome the caller and identify the reason for the call.",
      "Answer from approved information or collect contact details.",
      "Check the connected booking flow when the caller requests an appointment.",
      "Transfer or flag anything outside the assistant's scope.",
    ],
    benefits: [
      "A consistent first response",
      "Structured enquiry details",
      "Clear boundaries between automation and human support",
    ],
  },
  {
    slug: "appointment-booking-agent",
    title: "AI Appointment Booking Agent",
    category: ["AI Agents", "n8n & Automation", "API Integrations"],
    summary:
      "A booking assistant concept that checks availability, understands requests, and creates calendar events with confirmation.",
    description:
      "A portfolio demonstration for coordinating customer requests with a calendar while keeping confirmation and error handling explicit.",
    technologies: ["n8n", "Google Calendar API", "OpenAI API", "REST APIs"],
    cover: "/images/projects/appointment-booking.svg",
    coverAlt: "Calendar availability and appointment request connected by an automation flow",
    status: "Portfolio demonstration",
    githubUrl: null,
    demoUrl: null,
    problem:
      "Booking conversations can involve several messages to clarify the service, time, and availability before a calendar is updated.",
    solution:
      "An agent can collect the required details, check available slots, and ask for confirmation before creating a booking.",
    architecture: [
      { label: "Customer", detail: "Booking request" },
      { label: "AI agent", detail: "Collect details" },
      { label: "Calendar API", detail: "Check availability" },
      { label: "Confirmation", detail: "Create event" },
    ],
    workflow: [
      "Collect the requested service, date range, and contact details.",
      "Query available calendar slots and present suitable options.",
      "Confirm the selected slot with the customer before writing the event.",
      "Create the booking and send a confirmation with next steps.",
    ],
    benefits: [
      "Fewer manual availability checks",
      "Bookings created only after confirmation",
      "A traceable path for errors and rescheduling",
    ],
  },
  {
    slug: "email-automation",
    title: "AI Email Management and Response Automation",
    category: ["AI Agents", "n8n & Automation", "Business Solutions"],
    summary:
      "An email assistant concept that sorts incoming messages, identifies requests, and prepares suggested replies for review.",
    description:
      "A portfolio demonstration for triaging routine email while keeping a person in control of messages that need approval.",
    technologies: ["Gmail API", "OpenAI API", "n8n"],
    cover: "/images/projects/email-management.svg",
    coverAlt: "Email messages being categorized and routed through an AI-assisted workflow",
    status: "Portfolio demonstration",
    githubUrl: null,
    demoUrl: null,
    problem:
      "Shared inboxes can mix urgent requests, routine questions, and administrative messages that all require manual sorting.",
    solution:
      "A workflow can classify each email, summarize the request, and prepare a draft response for a team member to review.",
    architecture: [
      { label: "Gmail", detail: "Incoming email" },
      { label: "n8n", detail: "Filter and route" },
      { label: "AI", detail: "Classify and draft" },
      { label: "Team", detail: "Review and send" },
    ],
    workflow: [
      "Read a new message and exclude automated or irrelevant mail.",
      "Classify the request and extract key details.",
      "Draft a response using approved information and attach a short summary.",
      "Leave sending to a human reviewer unless a safe rule is explicitly configured.",
    ],
    benefits: [
      "A more organized inbox",
      "Drafts that are ready for review",
      "Human approval for customer-facing replies",
    ],
  },
  {
    slug: "business-reporting-agent",
    title: "AI Business Reporting Assistant",
    category: ["AI Agents", "API Integrations", "Business Solutions"],
    summary:
      "A reporting assistant concept that gathers business data and turns selected metrics into a concise, scheduled summary.",
    description:
      "A portfolio demonstration for helping a team review business data in plain language without inventing performance results.",
    technologies: ["Python", "OpenAI API", "Google Sheets", "APIs"],
    cover: "/images/projects/business-reporting.svg",
    coverAlt: "Business metrics and a reporting summary connected to an analytics workflow",
    status: "Portfolio demonstration",
    githubUrl: null,
    demoUrl: null,
    problem:
      "Preparing recurring reports can require collecting data from several tools and manually explaining what changed.",
    solution:
      "A reporting workflow can gather authorized metrics, calculate summaries, and draft a plain-language report for review.",
    architecture: [
      { label: "Data sources", detail: "Sheets and APIs" },
      { label: "Python", detail: "Validate metrics" },
      { label: "AI", detail: "Draft narrative" },
      { label: "Report", detail: "Review and share" },
    ],
    workflow: [
      "Collect only the selected metrics from approved sources.",
      "Validate ranges and calculate comparisons before summarizing.",
      "Draft a short report grounded in the calculated data.",
      "Flag missing or unusual data for human review before sharing.",
    ],
    benefits: [
      "A repeatable reporting process",
      "Clear explanations tied to real data",
      "Fewer manual collection steps",
    ],
  },
  {
    slug: "ecommerce-automation",
    title: "AI E-commerce Order Management Agent",
    category: ["AI Agents", "n8n & Automation", "API Integrations"],
    summary:
      "An order-support concept that checks order information, updates records, and sends clear status notifications.",
    description:
      "A portfolio demonstration for connecting order questions with verified order data and customer notifications.",
    technologies: ["n8n", "WhatsApp", "REST APIs", "OpenAI API"],
    cover: "/images/projects/ecommerce-orders.svg",
    coverAlt: "E-commerce order status moving through connected inventory and notification steps",
    status: "Portfolio demonstration",
    githubUrl: null,
    demoUrl: null,
    problem:
      "Customers often need a quick answer about order status, while teams repeat lookups across storefront and messaging tools.",
    solution:
      "A workflow can verify an order against the source system, answer within set boundaries, and route exceptions to staff.",
    architecture: [
      { label: "Customer", detail: "Order question" },
      { label: "WhatsApp", detail: "Verify details" },
      { label: "Order API", detail: "Check source data" },
      { label: "Workflow", detail: "Notify or escalate" },
    ],
    workflow: [
      "Request the minimum details needed to identify an order.",
      "Verify status from the authorized order system.",
      "Return a concise update without exposing unrelated customer data.",
      "Escalate exceptions such as missing or delayed records.",
    ],
    benefits: [
      "Faster routine order updates",
      "Responses based on the source system",
      "A defined route for exceptions",
    ],
  },
  {
    slug: "website-ai-chatbot",
    title: "AI Website Chatbot",
    category: ["AI Agents", "AI Chatbots", "Business Solutions"],
    summary:
      "A website assistant concept that answers approved questions, captures enquiries, and directs visitors to the right next step.",
    description:
      "A portfolio demonstration for grounding a website assistant in business information and routing useful enquiries to a team.",
    technologies: ["OpenAI API", "JavaScript", "Webhooks", "n8n"],
    cover: "/images/projects/website-chatbot.svg",
    coverAlt: "Website chat interface connected to a knowledge source and lead handoff",
    status: "Portfolio demonstration",
    githubUrl: null,
    demoUrl: null,
    problem:
      "Website visitors may leave when service details are difficult to find or a contact form asks them to wait for a reply.",
    solution:
      "A grounded assistant can answer from approved content, collect an enquiry, and hand off requests that need a person.",
    architecture: [
      { label: "Website", detail: "Visitor question" },
      { label: "Chat UI", detail: "Collect context" },
      { label: "AI", detail: "Answer from content" },
      { label: "Webhook", detail: "Send enquiry" },
    ],
    workflow: [
      "Collect the visitor's question and relevant conversation context.",
      "Search approved business information for a grounded answer.",
      "Offer a relevant contact path when the answer is unclear.",
      "Send consented lead details to the configured business workflow.",
    ],
    benefits: [
      "A faster route to business information",
      "More structured enquiries",
      "A safe handoff when information is missing",
    ],
  },
  {
    slug: "kenchic-order-automation",
    title: "Kenchic Order Processing Automation",
    category: ["Enterprise", "Business Solutions", "API Integrations"],
    summary:
      "Automated order intake for a leading poultry producer: orders from email, WhatsApp, notes and PDFs are read, checked and posted to the ERP without manual keying.",
    description:
      "An enterprise automation for Kenchic, a leading poultry producer trusted by households and institutions, that turns orders arriving in many formats into validated ERP entries around the clock.",
    technologies: [
      "AI document reading",
      "ERP integration",
      "Workflow automation",
      "Business rules",
      "Email",
      "WhatsApp",
    ],
    cover: "/images/projects/kenchic-order-automation.svg",
    coverAlt: "Workflow from order channels through order reading and business rules into the ERP",
    status: "Enterprise engagement",
    githubUrl: null,
    demoUrl: null,
    problem:
      "As demand grew, so did the effort of receiving, processing and dispatching orders. Orders came in by email, WhatsApp, handwritten notes and scanned PDFs, sometimes as late as midnight. Clerks opened each message by hand, read the product codes, customer details and quantities, keyed them into the ERP, checked stock, flagged errors and coordinated with dispatch while deliveries were already rolling. A small slip in a SKU or quantity could cause delays and customer returns. Hiring more clerks, asking customers to order earlier and setting cutoff times helped a little, but the work still depended on too much manual processing.",
    solution:
      "The automation was connected to the existing order channels, so the sales team kept working exactly as before. Whether an order arrived as typed text, a scanned form, a photographed note or a PDF, it was read in real time and the key details were extracted: SKUs, customer information, delivery dates and quantities. Together with Kenchic's team, the ERP setup was adjusted to accept these inputs through automated workflows. Rules that clerks used to apply by hand, such as validating product codes, checking stock levels and tagging orders, now run inside the flow. Valid orders go straight into the ERP, and anything doubtful is flagged for a person to review.",
    architecture: [
      {
        label: "Order channels",
        detail:
          "Email, WhatsApp, handwritten notes and scanned PDFs, unchanged for the sales team.",
      },
      {
        label: "Order reading",
        detail: "Extracts SKUs, customer details, delivery dates and quantities in real time.",
      },
      {
        label: "Business rules",
        detail: "Validates product codes, checks stock and tags each order.",
      },
      {
        label: "ERP",
        detail: "Receives valid orders directly; exceptions go to staff for review.",
      },
    ],
    workflow: [
      "An order arrives through one of the existing channels, at any hour.",
      "The order is read and the key details are extracted, whatever the format.",
      "Business rules validate the product codes, check stock and assign order tags.",
      "Valid orders are posted straight into the ERP.",
      "Orders with issues are flagged so a person can review them before dispatch.",
    ],
    benefits: [
      "Faster order processing, with late-night data entry removed.",
      "Fewer errors in SKUs and quantities, with the same controls as before.",
      "No extra hiring needed to handle growing order volume.",
      "Staff moved to distribution planning, distributor relationships and demand analysis.",
      "Orders handled around the clock instead of waiting for the next shift.",
    ],
  },
  {
    slug: "pwani-order-automation",
    title: "Pwani Oil Order Processing Automation",
    category: ["Enterprise", "Business Solutions", "API Integrations"],
    summary:
      "Automated order intake for a well-known consumer goods producer: orders from email, scans and WhatsApp are read, checked and routed into the ERP, with order entry three times faster.",
    description:
      "An enterprise automation for Pwani Oil Products, the maker of brands such as Freshfri, Salit and Detrex, that turns orders arriving in many formats into clean ERP entries around the clock.",
    technologies: [
      "AI document reading",
      "ERP integration",
      "Workflow automation",
      "Business rules",
      "Email",
      "WhatsApp",
    ],
    cover: "/images/projects/pwani-order-automation.svg",
    coverAlt: "Workflow from order channels through order reading and business rules into the ERP",
    status: "Enterprise engagement",
    githubUrl: null,
    demoUrl: null,
    problem:
      "Demand from wholesalers, retailers and institutions kept growing, and order volumes grew with it. Orders streamed in by email, scanned documents and WhatsApp, some late into the night. Every message had to be opened by hand, its often unclear format interpreted, and the SKUs and customer details typed into the ERP. The process was slow and error-prone, and one wrong digit or missed item could mean a delayed shipment, a wrong dispatch and an unhappy customer. Adding data clerks, setting internal deadlines and asking customers to tidy up their order formats helped the team cope with the daily rush, but did not remove the underlying problem.",
    solution:
      "Customers did not have to change how they send orders. The automation was connected to the existing inboxes and order channels, and whether a distributor sent a typed list, a blurry photo or a scanned PDF, it was read and the key data extracted in real time: SKUs, quantities and delivery instructions. It was then integrated with the ERP and set up with workflows that mirror the company's business rules: checking product availability, validating order formats, flagging incomplete entries and routing clean orders straight into the system.",
    architecture: [
      {
        label: "Order channels",
        detail: "Email, scanned documents and WhatsApp, unchanged for customers.",
      },
      {
        label: "Order reading",
        detail: "Extracts SKUs, quantities and delivery instructions in real time.",
      },
      {
        label: "Business rules",
        detail: "Checks availability, validates formats and flags incomplete entries.",
      },
      {
        label: "ERP",
        detail: "Receives clean orders directly; incomplete ones are held for review.",
      },
    ],
    workflow: [
      "An order arrives through an existing channel, at any hour.",
      "The message, photo or scan is read and the order details are extracted.",
      "Business rules check product availability and validate the order format.",
      "Clean orders are routed directly into the ERP.",
      "Incomplete entries are flagged so staff can resolve them.",
    ],
    benefits: [
      "Order entry three times faster.",
      "Far fewer data errors, and manual entry almost eliminated.",
      "No need to keep adding clerks as volumes grow.",
      "Operations time freed for logistics strategy, distributor engagement and inventory optimisation.",
      "Orders processed around the clock, however they arrive.",
    ],
  },
  {
    slug: "ontrip-web-app",
    title: "Ontrip: Business Travel & Expense Platform",
    category: ["Web Application", "Business Solutions"],
    summary:
      "A web application for booking business travel, managing expenses and controlling company spend in one place.",
    description:
      "Web application development for Ontrip (ontriphq.com), a platform that brings corporate travel booking, expense management, virtual and corporate cards and finance controls together in one place.",
    technologies: [
      "Web application",
      "Travel booking",
      "Expense management",
      "Corporate cards",
      "Approval workflows",
      "Role-based access",
    ],
    cover: "/images/web-apps/ontrip.jpg",
    coverAlt:
      "Ontrip homepage showing the business travel and expenses platform with a travel spend dashboard and corporate card",
    status: "Web application",
    githubUrl: null,
    demoUrl: "https://www.ontriphq.com",
    problem:
      "Companies often run travel bookings, receipts, card payments and approvals through separate tools and spreadsheets. Travelers are left with paperwork, travel managers struggle to enforce policy, and finance teams have no live view of spend and must reconcile receipts long after the trip.",
    solution:
      "A single web platform where employees book flights, hotels, cars and transfers, pay with controlled corporate or virtual cards, and capture receipts that are matched to card transactions, coded and sent for approval. Travel managers set policies, approval rules and spending limits, while finance sees spend in real time and gets clean data for accounting. Role-based access, audit trails and protected payments support governance, and the public site covers the platform, solutions for each team, pricing, contact and a get-started request.",
    architecture: [
      {
        label: "Travel booking",
        detail: "Flights, hotels, cars and transfers booked in one place within company policy.",
      },
      {
        label: "Payments",
        detail: "Virtual and corporate cards with spending limits and live transactions.",
      },
      {
        label: "Expenses",
        detail: "Receipts captured by mobile or email, matched to card transactions and coded.",
      },
      {
        label: "Control and reporting",
        detail: "Policies, approval workflows and real-time spend visibility for finance.",
      },
    ],
    workflow: [
      "An employee submits a trip request and the travel policy is applied automatically.",
      "A manager approves the request in one step.",
      "The booking is confirmed and paid with a controlled card.",
      "Receipts are captured on mobile or by email and matched to the card transaction.",
      "The expense is coded to the right project and cost center, and synced to accounting.",
    ],
    benefits: [
      "One platform for travel, expenses, payments and approvals.",
      "Travel policies applied automatically at the point of booking.",
      "Less paperwork for travelers, with receipts matched for them.",
      "Live visibility of company spend for finance and travel managers.",
      "Role-based access and audit trails for stronger control.",
    ],
  },
  {
    slug: "ringa-web-app",
    title: "Ringa: Cloud Business Phone System",
    category: ["Web Application", "Business Solutions"],
    summary:
      "A web application that turns a business's existing phone number into a full business line with IVR, call routing and analytics.",
    description:
      "Web application development for Ringa (ringaphone.co), a cloud business phone system for African businesses that adds a greeting, IVR menu, smart call routing, recording and analytics to a company's current number.",
    technologies: [
      "Web application",
      "Cloud PBX",
      "IVR",
      "Call routing",
      "Call analytics",
      "Mobile and desktop apps",
    ],
    cover: "/images/web-apps/ringa.jpg",
    coverAlt:
      "Ringa homepage showing the modern business phone system for Africa with the web and mobile apps",
    status: "Web application",
    githubUrl: null,
    demoUrl: "https://www.ringaphone.co",
    problem:
      "Many businesses handle customer calls on scattered SIM cards and personal phones. Calls get missed, callers hear no greeting or menu, conversations are not recorded, and owners have no insight into how their team handles customers.",
    solution:
      "A cloud phone system that runs in the browser and on staff mobile phones, with no hardware to buy. A business signs up with the number it already uses, sets a welcome greeting, builds a Press 1, 2, 3 menu and routing rules visually, and calls then reach the right person wherever they are. Calls can be recorded and distributed across team members, and analytics show call volume, response time and staff activity. The public site explains features and use cases for retail, professionals, agencies, clinics, schools, hotels and more, with pricing, contact and sign-up pages.",
    architecture: [
      {
        label: "Business number",
        detail: "The company's existing number becomes a full business line.",
      },
      {
        label: "Greeting and IVR",
        detail: "A custom welcome message and Press 1, 2, 3 menu built visually.",
      },
      {
        label: "Call routing",
        detail: "Calls sent to available staff and distributed across the team.",
      },
      {
        label: "Apps and analytics",
        detail: "Mobile and desktop apps, call recording and performance analytics.",
      },
    ],
    workflow: [
      "A business signs up with its current phone number.",
      "It records a greeting and configures the IVR menu and call routing.",
      "A customer calls and hears the greeting and menu.",
      "The call is routed to the right team member on mobile or desktop.",
      "Calls are recorded and tracked in analytics for review.",
    ],
    benefits: [
      "No missed customer calls, thanks to routing and missed-call alerts.",
      "A more professional image from the first ring.",
      "Faster response times, with calls reaching the right person.",
      "Team members can take calls from anywhere on mobile or desktop.",
      "One system replaces multiple SIM cards and scattered lines.",
    ],
  },
  {
    slug: "tillopay-web-app",
    title: "Tillopay: Payment Reconciliation Platform",
    category: ["Web Application", "Business Solutions"],
    summary:
      "A web application that tracks and reconciles M-Pesa and bank payments in real time across branches and stations.",
    description:
      "Web application development for Tillopay (tillopay.com), a platform for African businesses that automates M-Pesa and bank payment tracking and reconciliation across all branches and stations.",
    technologies: [
      "Web application",
      "M-Pesa",
      "Bank payments",
      "Payment reconciliation",
      "Real-time dashboard",
      "Multi-branch",
    ],
    cover: "/images/web-apps/tillopay.jpg",
    coverAlt: "Tillopay homepage showing a transactions dashboard with matched M-Pesa payments",
    status: "Web application",
    githubUrl: null,
    demoUrl: "https://tillopay.com",
    problem:
      "Businesses that collect payments through M-Pesa tills and bank transfers, often across several branches or stations, end up reconciling by hand. Staff scroll through statements, match receipts to sales and chase payments that do not line up, which is slow, easy to get wrong and leaves owners without a clear daily picture of what has actually been paid.",
    solution:
      "A web platform that picks up payments as they arrive and shows them in one transactions view with the receipt reference, payer, channel, amount, status and date. Payments are matched automatically, the dashboard shows total volume, matched volume and the match rate, and anything that does not match is flagged for follow-up. Staff can search by receipt, phone number or payer, and managers see every branch and station in one place. The public site explains how it works, pricing and contact, with free sign-up and a demo request.",
    architecture: [
      {
        label: "Payment channels",
        detail: "M-Pesa tills and bank payments collected from every branch and station.",
      },
      {
        label: "Real-time capture",
        detail:
          "Each payment recorded as it arrives, with receipt reference, payer, channel and amount.",
      },
      {
        label: "Automatic matching",
        detail: "Payments matched to what was expected, with unmatched items flagged.",
      },
      {
        label: "Dashboard and search",
        detail: "Totals, match rate and a searchable transactions view across all branches.",
      },
    ],
    workflow: [
      "A customer pays through an M-Pesa till or a bank channel.",
      "The payment is captured in real time with its receipt reference, payer and amount.",
      "It is matched against what the business expected to receive.",
      "Matched payments are marked as such, and unmatched ones are flagged.",
      "The team searches and reviews transactions while managers watch totals and match rate across branches.",
    ],
    benefits: [
      "A live view of payments across every branch and station.",
      "Far less manual matching of receipts and statements.",
      "Unmatched payments flagged instead of going unnoticed.",
      "M-Pesa and bank payments tracked together in one place.",
      "Quick search by receipt, phone number or payer.",
    ],
  },
];

export const technologyGroups = [
  {
    title: "AI and language models",
    items: ["OpenAI", "ChatGPT API", "Claude", "Google Gemini", "LangChain", "AI Agents", "RAG"],
  },
  {
    title: "Automation platforms",
    items: ["n8n", "Make.com", "Zapier", "AI Workflow Automation"],
  },
  {
    title: "Programming and development",
    items: ["Python", "JavaScript", "JSON", "FastAPI", "React", "Next.js"],
  },
  {
    title: "APIs and integrations",
    items: ["REST APIs", "Webhooks", "API Authentication", "OAuth", "Third-party Integrations"],
  },
  {
    title: "Business applications",
    items: [
      "WhatsApp Business API",
      "HubSpot",
      "Salesforce",
      "Google Sheets",
      "Gmail",
      "Slack",
      "CRM Systems",
      "Booking Systems",
      "Accounting Software",
    ],
  },
];

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: "AI Backend Developer",
    company: "Independent Project-Based Work",
    period: "Jun 2026 – Dec 2026",
    summary:
      "Developed AI-powered backend systems, REST APIs, authentication frameworks and AI-driven workflows, leveraging Python, FastAPI, Supabase and modern LLM technologies.",
    highlights: [
      "Developed 6 production-oriented REST APIs using Python and FastAPI.",
      "Implemented authentication and 3 role-based authorization systems using Supabase.",
      "Built and tested AI-powered backend workflows incorporating LLMs, Retrieval-Augmented Generation (RAG) and AI agents.",
      "Created and executed 16 automated test cases for an AI backend evaluation suite.",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "Supabase",
      "REST APIs",
      "LLMs",
      "RAG",
      "AI Agents",
      "API Integration",
    ],
  },
  {
    role: "AI Automation & Integration Consultant",
    company: "Freelance",
    period: "Nairobi, Kenya | Oct 2025 – Jun 2026",
    summary:
      "Designed and implemented end-to-end AI automation solutions and API integrations for founders and small businesses, streamlining sales, customer support and business operations.",
    highlights: [
      "Integrated 10+ third-party APIs into automated workflows using n8n.",
      "Designed AI-powered workflows integrating OpenAI, LangChain and external business applications.",
      "Reduced client onboarding time by over 40% through workflow automation and process optimization.",
      "Developed reusable automation templates to help businesses streamline operations and scale without increasing manual workloads.",
      "Connected business applications and services through API-based integrations to improve data flow and operational efficiency.",
    ],
    technologies: [
      "n8n",
      "OpenAI",
      "LangChain",
      "REST APIs",
      "Webhooks",
      "AI Automation",
      "API Integration",
    ],
  },
];

export const approachSteps = [
  {
    number: "01",
    title: "Understand the business problem",
    detail:
      "Map the current process, find the bottlenecks, and identify where automation can make a practical difference.",
  },
  {
    number: "02",
    title: "Design the AI solution",
    detail: "Choose the right models, automation platform, APIs, and integrations for the job.",
  },
  {
    number: "03",
    title: "Build and integrate",
    detail:
      "Connect the workflow, configure the agent, and build clear paths for errors and human review.",
  },
  {
    number: "04",
    title: "Test, optimise, and scale",
    detail:
      "Test real scenarios, improve reliability, and refine the system around actual business needs.",
  },
];

export const achievementLabels = [
  "AI automation projects",
  "Workflow integrations",
  "Business processes automated",
  "Applications connected",
];

// Stats are derived from real data in this file; edit freely, never invent figures.
export const stats = [
  { value: String(projects.length), label: "Portfolio demonstrations" },
  { value: String(technologyGroups.length), label: "Technology areas" },
  { value: String(experience.length), label: "AI & automation roles" },
  { value: "5", label: "Business functions targeted" },
];

export const transferableSkills = [
  "Business process analysis",
  "Customer experience",
  "Sales automation",
  "CRM workflows",
  "Business operations",
  "Process improvement",
  "Digital business solutions",
];

export const testimonials = [
  {
    quote:
      "Arnold played a key role in automating our travel and expense management workflows at OntripHQ. His AI integrations streamlined booking processes, expense tracking, and operational workflows, improving efficiency and reducing manual tasks. His technical expertise, problem solving skills, and understanding of business automation made him a valuable technology partner.",
    name: "Ben B.",
    role: "Co-founder, OntripHQ",
  },
  {
    quote:
      "Arnold delivered an excellent recruitment automation solution that streamlined our resume screening and integrated seamlessly with our ERP system. The solution reduced manual HR workloads, improved applicant evaluation, and made candidate management more efficient. His technical expertise and understanding of business processes were exceptional.",
    name: "Brenda W.",
    role: "Human Resources, The Council of Governors",
  },
  {
    quote:
      "Arnold delivered an effective AI powered visitor management solution that automated our entrance and visitor registration processes. The system improved visitor check in efficiency, integrated with our CRM, enhanced security, and reduced manual administrative work. His professionalism and ability to translate operational needs into practical automation solutions were outstanding.",
    name: "Joy O.",
    role: "Institute of Primate Research",
  },
];

export interface AwardItem {
  title: string;
  issuer: string;
  issuerUrl: string;
  image: string;
  imageAlt: string;
  summary: string;
  companyOverview: string;
  impact: string;
  tags: string[];
}

export const awards: AwardItem[] = [
  {
    title: "SWVL Mavericks Award — Enterprise Sales Automation",
    issuer: "SWVL Global Holdings",
    issuerUrl: "https://www.swvl.com",
    image: "/images/awards/swvl-mavericks-award.jpg",
    imageAlt:
      "Arnold Opiyo receiving the SWVL Mavericks award plaque from SWVL Global Holdings leadership",
    summary:
      "Awarded the SWVL Mavericks recognition by SWVL Global Holdings for implementing enterprise sales automation systems that streamlined B2B outreach, pipeline management, and corporate deal conversion.",
    companyOverview:
      "SWVL Global Holdings (swvl.com) is a global tech-enabled mass transit and enterprise mobility provider delivering managed corporate transportation (Mobility-as-a-Service) and fleet management software (SaaS) for businesses, schools, and transit agencies.",
    impact:
      "Automating prospect qualification, CRM pipeline tracking, and structured multi-touch follow-ups cut manual sales admin, shortened B2B enterprise response cycles, and enabled the team to scale outbound corporate shuttle deals and close more B2B accounts consistently.",
    tags: ["Enterprise Sales Automation", "B2B Mobility", "CRM Workflows", "Pipeline Automation"],
  },
];

export const projectTypes = [
  "AI agent",
  "Automation workflow",
  "API integration",
  "Business solution",
  "AI chatbot",
  "Other",
];

// Enterprise engagements. Outcomes are the headline results reported for each engagement;
// add your own role and any further verified detail in `role` and `details` before publishing more.
export interface EnterpriseProject {
  slug: string;
  client: string;
  title: string;
  outcomeValue: string;
  outcomeLabel: string;
  problem: string;
  solution: string;
  technologies: string[];
  projectSlug: string | null;
  image: string;
  imageAlt: string;
}

export const enterpriseProjects: EnterpriseProject[] = [
  {
    slug: "pwani-order-entry",
    client: "Pwani Oil",
    title: "Faster order entry through workflow automation",
    outcomeValue: "3x",
    outcomeLabel: "faster order entry",
    problem:
      "Order entry depended on manual processing, which limited how quickly incoming orders could be captured and handled.",
    solution:
      "Workflow automation streamlined how orders are processed, replacing repeated manual steps with an automated flow.",
    technologies: ["Workflow automation", "Order processing", "Data automation"],
    projectSlug: "pwani-order-automation",
    image: "/images/enterprise/pwani-oil.jpg",
    imageAlt: "Pwani Oil Products range of cooking oils and margarines on a kitchen counter",
  },
  {
    slug: "kenchic-productivity",
    client: "Kenchic",
    title: "Doubling productivity without doubling headcount",
    outcomeValue: "2x",
    outcomeLabel: "productivity, same headcount",
    problem:
      "Manual data workflows tied output to staffing, so handling more work meant hiring more people.",
    solution:
      "Manual data workflows were automated so the existing team could take on a much larger workload.",
    technologies: ["Workflow automation", "Data automation", "Process improvement"],
    projectSlug: "kenchic-order-automation",
    image: "/images/enterprise/kenchic.jpg",
    imageAlt: "Staff in hairnets and white coats sorting chickens on a processing line at Kenchic",
  },
];

// Discovery-call availability. Times are in the time zone below; edit freely.
// Nairobi (EAT) is UTC+3 all year with no daylight saving.
export const bookingConfig = {
  timeZoneLabel: "Nairobi time (EAT, UTC+3)",
  utcOffsetHours: 3,
  weekdays: [1, 2, 3, 4, 5], // 0 = Sunday ... 6 = Saturday
  startHour: 9,
  endHour: 17,
  slotMinutes: 30,
  daysAhead: 45,
  noticeHours: 2,
};
