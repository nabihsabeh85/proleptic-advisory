export type CaseStudy = {
  companyType: string;
  size: string;
  problem: string;
  built: string;
  result: string;
  quote: string;
  quoteRole: string;
  permissionConfirmed: boolean;
};

export type HostQuote = {
  quote: string;
  author: string;
  role: string;
  permissionConfirmed: boolean;
};

export type Level = {
  number: 1 | 2 | 3 | 4;
  name: string;
  line: string;
};

export const site = {
  brand: {
    name: "Proleptic Advisory",
    tagline: "Act before the future arrives.",
    serviceArea: "Serving companies in Miami-Dade, Broward, and Palm Beach counties.",
    // TODO(nabih): change to "Proleptic Advisory LLC" once the LLC is formed
    copyright: "© 2026 Proleptic Advisory",
    founder: "Nabih Sabeh",
    skipLink: "Skip to content",
    logoAlt: "Proleptic Advisory",
    bookCall: "Book a call",
    menuOpen: "Menu",
    menuClose: "Close menu",
    mainNavLabel: "Main",
    footerNavLabel: "Footer",
    emailLabel: "Email",
    linkedinLabel: "LinkedIn",
    opensInNewTab: "(opens in a new tab)",
  },

  nav: [
    { label: "Scorecard", href: "/scorecard" },
    { label: "Speaking", href: "/speaking" },
    { label: "About", href: "/about" },
  ],

  footerNav: [
    { label: "Scorecard", href: "/scorecard" },
    { label: "Speaking", href: "/speaking" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy", href: "/privacy" },
  ],

  forms: {
    notConnected: "This form is not connected yet. Email us at {email}.",
    error: "Something went wrong. Please email {email}.",
    sending: "Sending...",
    required: "required",
    optional: "optional",
    requiredFieldError: "This field is required.",
    emailError: "Enter a valid email address.",
    fixErrors: "Please fix the highlighted fields.",
    errorPrefix: "Error:",
  },

  home: {
    metadata: {
      title: "Proleptic Advisory | AI that shows up in the numbers",
      description:
        "AI advisory for leaders of 50 to 500 person companies in South Florida. Find where AI saves real hours, build it in 30 days, and measure the result.",
    },
    hero: {
      eyebrow: "AI ADVISORY FOR SOUTH FLORIDA COMPANIES",
      title: "Your company pays for AI. Can you name the hours it saved last month?",
      body: "Proleptic Advisory helps leaders of 50 to 500 person companies turn AI licenses into measured results, starting with one workflow in 30 days.",
      primary: { label: "Take the 3-minute AI scorecard", href: "/scorecard" },
      secondary: { label: "Book a free talk for your group", href: "/speaking" },
    },
    problem: {
      eyebrow: "THE AI GAP",
      title: "Most AI pilots stall before they pay off.",
      stat: "About 5%",
      statText:
        "of enterprise AI pilots reach rapid revenue growth. Most stall with no measurable effect on profit.",
      source: "Source: MIT NANDA, The GenAI Divide: State of AI in Business 2025.",
      sourceHref:
        "https://finance.yahoo.com/news/mit-report-95-generative-ai-105412686.html",
      points: [
        "Budgets go to visible tools. The biggest returns come from back-office work.",
        "Generic chat tools do not fit how your teams actually work.",
        "Nobody measures the hours, so nobody can prove the value.",
      ],
    },
    levels: {
      eyebrow: "WHERE IS YOUR COMPANY?",
      title: "Four levels of AI at work.",
      items: [
        {
          number: 1,
          name: "Chat",
          line: "People ask a chatbot questions, one at a time.",
        },
        {
          number: 2,
          name: "Assistants",
          line: "AI that knows your company's documents and data.",
        },
        {
          number: 3,
          name: "Agents",
          line: "AI that finishes a task end to end, with no copying and pasting.",
        },
        {
          number: 4,
          name: "Automated processes",
          line: "Agents that run a whole workflow, with people approving the key steps.",
        },
      ] as Level[],
      diagramLabel:
        "The four levels of AI at work, rising from Chat to Automated processes",
      levelWord: "Level",
      yourLevel: "Your level",
      note: "Most companies we meet are at Level 1. The scorecard tells you where you are in three minutes.",
      cta: { label: "Find your level", href: "/scorecard" },
    },
    howItWorks: {
      eyebrow: "HOW IT WORKS",
      title: "Start small. Prove it. Then scale.",
      steps: [
        {
          title: "Free scorecard review",
          body: "30 minutes with Nabih. We walk through your score and find your top three automation candidates.",
        },
        {
          title: "30-day pilot",
          body: "We pick one workflow, build the AI agent, train your team, and report the hours saved on day 30. Half the fee is due at kickoff. The rest is due only if your team is using it on day 30.",
        },
        {
          title: "AI partner",
          body: "Each month we add one new automation, train your people, and report the hours saved. Three-month minimum, then month to month.",
        },
      ],
    },
    whatWeBuild: {
      eyebrow: "WHAT WE BUILD",
      title: "Agents for the work that eats your team's week.",
      items: [
        {
          icon: "inbox",
          title: "Shared inbox triage",
          body: "Sorts incoming email and drafts replies for staff to approve.",
        },
        {
          icon: "file-text",
          title: "Proposals and quotes",
          body: "Drafts a first version from a short intake form and past proposals.",
        },
        {
          icon: "book-open",
          title: "Employee policy assistant",
          body: "Answers HR and policy questions from your own handbook, with sources.",
        },
        {
          icon: "list-checks",
          title: "Meeting notes to tasks",
          body: "Turns recordings into summaries, decisions, and assigned tasks.",
        },
        {
          icon: "scale",
          title: "Contract and document summaries",
          body: "Pulls key terms, dates, and risks out of long documents.",
        },
        {
          icon: "bar-chart-3",
          title: "Weekly reports",
          body: "Builds the report from your spreadsheets and writes the summary.",
        },
      ],
      note: "We build on the tools you already pay for: Microsoft 365 Copilot and Copilot Studio, Google Workspace with Gemini, and Claude.",
    },
    whyProleptic: {
      eyebrow: "WHY PROLEPTIC",
      title: "Enterprise experience, sized for your company.",
      body: "Nabih Sabeh builds AI agents inside a Fortune 500 company. Proleptic Advisory brings that same playbook to companies with 50 to 500 employees, without the cost or the timeline of a large consulting firm.",
      // TODO(nabih): 3 achievements, each with a number, worded as approved by employer
      achievements: [] as string[],
      nameNote:
        "Proleptic comes from the Greek prolepsis: acting on the future before it arrives.",
      link: { label: "More about Nabih", href: "/about" },
      headshotAlt: "Portrait of Nabih Sabeh",
    },
    caseStudies: {
      eyebrow: "RESULTS",
      title: "What clients measured.",
      companyType: "Company type",
      size: "Size",
      problem: "Problem",
      built: "What we built",
      result: "Result",
    },
    speakingBand: {
      title: "Run a free AI talk for your members.",
      body: "45 minutes plus Q&A for CEO groups, chambers, and industry associations across South Florida. Includes a live AI agent build on stage.",
      cta: { label: "See the talk", href: "/speaking" },
    },
    finalCta: {
      title: "Find out where AI can save your team real hours.",
      primary: { label: "Take the scorecard", href: "/scorecard" },
      secondary: { label: "Or book a call" },
    },
  },

  caseStudies: [] as CaseStudy[],
  hostQuotes: [] as HostQuote[],

  scorecard: {
    metadata: {
      title: "AI Maturity Scorecard | Proleptic Advisory",
      description:
        "Ten yes-or-no questions. Three minutes. Find out which of the four levels of AI your company is at, and what to do next.",
    },
    intro: {
      eyebrow: "AI MATURITY SCORECARD",
      title: "Where does your company stand on AI?",
      body: "Ten yes-or-no questions. About three minutes. You see your result right away, with no email required.",
      start: "Start",
    },
    ui: {
      questionOf: "Question {n} of {total}",
      yes: "Yes",
      no: "No",
      back: "Back",
      next: "Next",
      keyboardHint: "Tip: press Y for Yes or N for No.",
      progressLabel: "Scorecard progress",
      scoreLine: "{score} out of 10",
      resultEyebrow: "YOUR RESULT",
      nextStepsTitle: "Three next steps",
      retake: "Retake the scorecard",
      yourAnswers: "Your answers",
    },
    questions: [
      "We know which AI tools our employees use, approved or not.",
      "We have a written AI use policy.",
      "More than half of our licensed employees use AI every week.",
      "We can name the hours AI saved us last month.",
      "Our AI tools can access our company data, with the right permissions.",
      "At least one AI agent completes a task end to end, with no copying and pasting.",
      "A named leader owns AI results.",
      "Our managers use AI in their own daily work.",
      "We train employees on AI at least once a quarter.",
      "We have a ranked list of our top five automation candidates.",
    ],
    levels: [
      {
        level: 1,
        min: 0,
        max: 3,
        name: "Chat",
        headline: "You are at Level 1: Chat.",
        description:
          "Your people are experimenting, but AI is not part of how work gets done yet.",
        steps: [
          "Write a one-page AI use policy.",
          "Pick one leader to own AI results.",
          "List the five tasks that eat the most staff hours.",
        ],
      },
      {
        level: 2,
        min: 4,
        max: 6,
        name: "Assistants",
        headline: "You are at Level 2: Assistants.",
        description:
          "AI is helping individuals, but the gains are not measured or shared.",
        steps: [
          "Connect AI to your company documents with the right permissions.",
          "Measure hours saved on one workflow.",
          "Train managers first, then their teams.",
        ],
      },
      {
        level: 3,
        min: 7,
        max: 8,
        name: "Agents",
        headline: "You are at Level 3: Agents.",
        description: "You have real automation. The next step is scale and measurement.",
        steps: [
          "Report hours saved monthly to the leadership team.",
          "Turn your best agent into a template for other departments.",
          "Rank your next five automation candidates by hours saved.",
        ],
      },
      {
        level: 4,
        min: 9,
        max: 10,
        name: "Automated processes",
        headline: "You are at Level 4: Automated processes.",
        description: "You are ahead of most companies your size.",
        steps: [
          "Review agent permissions and audit trails every quarter.",
          "Share results with your board.",
          "Look for workflows that cross departments.",
        ],
      },
    ],
    cta: {
      title: "What would you like to do next?",
      book: "Book your free 30-minute review",
    },
    leadForm: {
      title: "Prefer we reach out?",
      fields: {
        name: "Full name",
        email: "Work email",
        company: "Company",
        role: "Role",
        size: "Company size",
        tools: "AI tools you pay for",
      },
      sizes: ["Under 50", "50 to 99", "100 to 249", "250 to 500", "Over 500"],
      tools: ["Microsoft Copilot", "ChatGPT", "Claude", "Gemini", "None", "Other"],
      sizePlaceholder: "Select a size",
      consent:
        "Proleptic Advisory may contact me about my results. I can ask to be removed at any time.",
      submit: "Send my results",
      success: "Thank you. Nabih will reach out within one business day.",
    },
  },

  speaking: {
    metadata: {
      title: "Free AI Talk for Executive Groups | Proleptic Advisory",
      description:
        "A 45-minute talk with a live AI agent build for CEO groups, chambers, and associations in South Florida. Free, educational, no sales pitch.",
    },
    hero: {
      eyebrow: "SPEAKING",
      title:
        "Why most AI projects fail, and how your members' companies get into the 5%.",
      body: "A 45-minute talk plus Q&A for CEO groups, chambers of commerce, and industry associations. Educational, with no sales pitch in the room.",
      cta: { label: "Request a date", href: "#request" },
    },
    benefits: {
      title: "What members get",
      items: [
        "A clear picture of the four levels of AI at work, and where their company sits.",
        "A live AI agent built on stage from a real business document.",
        "What a Fortune 500 company learned about rolling out AI, sized for a 50 to 500 person company.",
        "A simple ROI worksheet and the AI Maturity Scorecard to use the next day.",
      ],
    },
    runOfShow: {
      title: "Run of show",
      minutesHeader: "Minutes",
      segmentHeader: "Segment",
      rows: [
        { minutes: "0 to 5", segment: "The gap between paying for AI and measuring it" },
        { minutes: "5 to 15", segment: "The four levels of AI at work" },
        {
          minutes: "15 to 30",
          segment: "Live build: an AI agent from a real business document",
        },
        { minutes: "30 to 40", segment: "What large companies learned the hard way" },
        { minutes: "40 to 45", segment: "The ROI math for a company your size" },
        { minutes: "45 to 60", segment: "Q&A" },
      ],
    },
    goodFitFor: {
      title: "Good fit for",
      tags: [
        "Vistage and EO chapters",
        "SHRM chapters",
        "CFO roundtables",
        "Chambers of commerce",
        "Industry associations",
        "Rotary and Kiwanis",
        "Business leadership groups",
      ],
    },
    logistics: {
      title: "Logistics",
      items: [
        {
          label: "Format",
          text: "in person in Miami-Dade, Broward, or Palm Beach County. Virtual on request.",
        },
        {
          label: "Length",
          text: "45 minutes plus 15 minutes of Q&A. Can be shortened to 30.",
        },
        {
          label: "Needs",
          text: "a screen with HDMI, Wi-Fi, and a microphone for rooms over 40 people.",
        },
        { label: "Cost", text: "free." },
      ],
    },
    hostQuotes: { title: "What hosts say" },
    form: {
      title: "Request a talk",
      fields: {
        name: "Full name",
        organization: "Organization or group",
        role: "Your role",
        email: "Email",
        phone: "Phone",
        groupType: "Group type",
        attendance: "Expected attendance",
        months: "Preferred months",
        notes: "Notes",
      },
      groupTypes: [
        "Vistage or EO",
        "SHRM",
        "CFO roundtable",
        "Chamber of commerce",
        "Industry association",
        "Rotary or Kiwanis",
        "Other",
      ],
      attendance: ["Under 20", "20 to 50", "51 to 100", "Over 100"],
      selectPlaceholder: "Select one",
      submit: "Request a talk",
      success: "Thank you. Nabih will reply within one business day to confirm a date.",
      talkFirst: "Prefer to talk first?",
      talkFirstLink: "Book a call about a talk",
    },
  },

  about: {
    metadata: {
      title: "About Nabih Sabeh | Proleptic Advisory",
      description:
        "Nabih Sabeh builds AI agents inside a Fortune 500 company and helps 50 to 500 person companies get measurable results from AI.",
    },
    intro: {
      title: "Nabih Sabeh",
      subtitle: "Founder, Proleptic Advisory",
      // TODO(nabih): confirm wording is approved by employer
      body: "I build AI agents inside a Fortune 500 company, working with Microsoft Copilot Studio, Copilot, and Claude. I started Proleptic Advisory because companies with 50 to 500 employees are paying for AI and not seeing results, and they cannot wait nine months or pay large-firm rates to fix it.",
    },
    experience: {
      title: "What I have built",
      // TODO(nabih): 3 to 5 achievements, each with a number. Example format: "Built an HR self-service agent used by X employees, saving Y hours a month."
      achievements: [] as string[],
    },
    credentials: {
      title: "Credentials",
      // TODO(nabih): certifications and education
      items: [] as string[],
    },
    howIWork: {
      title: "How I work",
      points: [
        "I start with your workflow, not with a tool.",
        "I measure hours saved from day one.",
        "Your team owns what we build. No lock-in.",
      ],
    },
    theName: {
      title: "The name",
      body: "Proleptic comes from the Greek prolepsis: acting on the future before it arrives. That is the job: help leaders act on AI before their competitors do.",
    },
    cta: {
      book: "Book a call",
      scorecard: { label: "Take the scorecard", href: "/scorecard" },
    },
  },

  contact: {
    metadata: {
      title: "Contact | Proleptic Advisory",
      description:
        "Book a 30-minute call, send an email, or message Proleptic Advisory. Based in South Florida.",
    },
    title: "Let's talk.",
    body: "Based in South Florida. Meetings in person, on Google Meet, or on Microsoft Teams.",
    options: {
      book: { title: "Book a 30-minute call", cta: "Choose a time" },
      email: { title: "Email", cta: "Write to us" },
      linkedin: { title: "LinkedIn", cta: "View profile" },
    },
    form: {
      title: "Send a message",
      fields: {
        name: "Full name",
        email: "Email",
        company: "Company",
        message: "Message",
      },
      charCount: "{count} of {max} characters",
      submit: "Send message",
      success: "Thank you. Nabih will reply within one business day.",
    },
  },

  privacy: {
    metadata: {
      title: "Privacy Policy | Proleptic Advisory",
      description:
        "What Proleptic Advisory collects through its forms, why, who processes it, and how to ask for deletion.",
    },
    // TODO(nabih): have an attorney review before launch
    title: "Privacy policy",
    lastUpdatedLabel: "Last updated",
    lastUpdated: "November 27, 2026",
    contactLine: "Questions or deletion requests:",
    sections: [
      {
        heading: "What we collect",
        body: [
          "We collect only what you type into our forms: your name, email, company, role, and any message or answers you choose to send. If you use the AI Maturity Scorecard, your answers stay in your browser until you choose to send them to us.",
        ],
      },
      {
        heading: "Why we collect it",
        body: [
          "We use it to reply to you and to follow up on your scorecard result or talk request.",
        ],
      },
      {
        heading: "Who processes it",
        body: [
          "Formspree delivers form submissions to us by email. Cloudflare hosts this website and provides cookieless analytics that count visits without identifying you.",
        ],
      },
      {
        heading: "What we do not do",
        body: [
          "We do not sell or share your information. We do not use advertising cookies. This site sets no cookies and shows no tracking banners.",
        ],
      },
      {
        heading: "How long we keep it",
        body: [
          "We keep your information until you ask us to delete it, or for 24 months after our last contact, whichever comes first.",
        ],
      },
      {
        heading: "How to ask for deletion",
        body: [
          "Email us at the address below and tell us what to remove. We will confirm once it is done.",
        ],
      },
    ],
  },

  notFound: {
    metadata: {
      title: "Page not found | Proleptic Advisory",
      description:
        "This page does not exist. Return to the home page or take the AI Maturity Scorecard.",
    },
    title: "This page arrived too early.",
    body: "It does not exist yet. Try the home page or take the scorecard.",
    home: "Home",
    scorecard: "Scorecard",
  },
} as const;

export type Site = typeof site;
