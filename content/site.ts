export type Level = {
  number: 1 | 2 | 3 | 4;
  name: string;
  line: string;
};

export type Feature = { title: string; body: string };

export type Stat = { value: string; label: string };

export type Photo = { file: string; alt: string; caption: string; credit: string };

export type CaseStudy = {
  slug: string;
  function: string;
  platform: string;
  title: string;
  summary: string;
  metric: string;
  metricLabel: string;
  status: string;
  problem: readonly string[];
  built: readonly string[];
  approach: readonly string[];
  outcome: string;
};

export type ServiceSection = {
  title: string;
  body: string;
  items: readonly Feature[];
};

export type ServicePage = {
  metadata: { title: string; description: string };
  hero: {
    eyebrow: string;
    title: string;
    body: string;
    cta: { label: string; href: string };
  };
  outcomes: { title: string; items: readonly string[] };
  photo?: Photo;
  offerings: ServiceSection;
  process?: { title: string; steps: readonly { title: string; body: string }[] };
  proof?: { eyebrow: string; title: string; slugs: readonly string[] };
  cta: { title: string; body: string; primary: { label: string; href: string } };
};

const photos = {
  home: {
    file: "home",
    alt: "Light falling across the face of a grey concrete building.",
    caption: "Structure before decoration. The way we build agents.",
    credit: "Photograph: kiryl, Unsplash",
  },
  solutions: {
    file: "solutions",
    alt: "Two people reviewing printed documents together at a table.",
    caption: "Every agent is tested against the documents your team actually handles.",
    credit: "Photograph: Olena Kholina, Unsplash",
  },
  training: {
    file: "training",
    alt: "A hand drawing a process diagram on a whiteboard.",
    caption: "Builders learn on their own workflows, not on sample data.",
    credit: "Photograph: Slidebean, Unsplash",
  },
  support: {
    file: "support",
    alt: "A quiet office hallway lined with glass-panelled rooms.",
    caption: "Agents in production are checked every month, not just at launch.",
    credit: "Photograph: Nastuh Abootalebi, Unsplash",
  },
  about: {
    file: "about",
    alt: "A tree-lined street between high-rise buildings in Miami.",
    caption: "Headquartered in South Florida. Working across time zones.",
    credit: "Photograph: Nicholas Fuentes, Unsplash",
  },
} satisfies Record<string, Photo>;

export const site = {
  brand: {
    name: "Proleptic Advisory",
    tagline: "Act before the future arrives.",
    serviceArea:
      "Headquartered in South Florida. Working with clients across the Americas, Europe, and Asia Pacific.",
    // TODO(owner): change to "Proleptic Advisory LLC" once the LLC is formed
    copyright: "© 2026 Proleptic Advisory",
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

  photos,

  nav: [
    { label: "Solutions", href: "/solutions" },
    { label: "Training", href: "/training" },
    { label: "Support", href: "/support" },
    { label: "Case studies", href: "/case-studies" },
    { label: "About", href: "/about" },
  ],

  footerNav: [
    { label: "Solutions", href: "/solutions" },
    { label: "Training", href: "/training" },
    { label: "Support", href: "/support" },
    { label: "Case studies", href: "/case-studies" },
    { label: "AI Scorecard", href: "/scorecard" },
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
      title:
        "Proleptic Advisory | AI solutions, training, and support that show up in the numbers",
      description:
        "Proleptic Advisory designs, builds, and supports AI agents for organizations worldwide, and trains their teams to run them. Every engagement starts with a baseline and ends with a measured result.",
    },
    hero: {
      eyebrow: "AI SOLUTIONS, TRAINING, AND SUPPORT",
      title: "AI that shows up in the numbers.",
      body: "Proleptic Advisory helps organizations turn AI investment into measured results. We build agents on the platforms you already own, train your people to run them, and support them in production, with hours saved reported every month.",
      primary: { label: "Book a scoping call", href: "/contact" },
      secondary: { label: "See the case studies", href: "/case-studies" },
    },
    stats: {
      eyebrow: "RESULTS IN NUMBERS",
      title: "What client teams got back.",
      items: [
        {
          value: "15 min",
          label: "per tax filing translated, down from 3 to 8 hours of manual work",
        },
        {
          value: "200+",
          label: "finance analyst hours a year returned on investor questionnaires",
        },
        {
          value: "4 min",
          label: "for a first-pass NDA review with a tracked-changes redline, in pilot",
        },
        {
          value: "10 agents",
          label: "in delivery across five business units within five months",
        },
      ] as Stat[],
      note: "Figures come from client baselines, sign-offs, and pilot records. Pilot and target figures are labeled as such in each case study.",
    },
    pillars: {
      eyebrow: "WHAT WE DO",
      title: "Three ways we work with you.",
      items: [
        {
          title: "AI Solutions",
          body: "We design and build AI agents for the work that eats your teams' weeks: document processing, questionnaires, contract review, employee support, and reporting. Built on Microsoft Copilot Studio, Claude, or Google Gemini, and tested against your real documents.",
          link: { label: "Explore solutions", href: "/solutions" },
        },
        {
          title: "Training & Enablement",
          body: "Academies, builder certification, and coaching so your people can build and run agents without us. Executive briefings for leaders who need to set direction and governance.",
          link: { label: "Explore training", href: "/training" },
        },
        {
          title: "Support & Managed AI",
          body: "Monitoring, maintenance, and monthly value reporting for every agent in production. A named owner on your side, a named engineer on ours, and a number your leadership can check.",
          link: { label: "Explore support", href: "/support" },
        },
      ],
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
        "Generic chat tools do not fit how teams actually work.",
        "Nobody records the baseline, so nobody can prove the value.",
        "Projects stall for months because no one owns the agent after launch.",
      ],
    },
    levels: {
      eyebrow: "WHERE IS YOUR ORGANIZATION?",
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
          line: "AI that knows your organization's documents and data.",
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
      note: "Most organizations we meet are at Level 1 or 2. The scorecard tells you where you are in three minutes.",
      cta: { label: "Find your level", href: "/scorecard" },
    },
    howWeWork: {
      eyebrow: "HOW WE WORK",
      title: "Four steps, and your team is in every one.",
      steps: [
        {
          title: "Discover",
          body: "We sit with the people who do the work, agree the business result with their leader, and record how long the task takes today.",
        },
        {
          title: "Build",
          body: "We build on the platform you already own and test against real documents. Each agent goes from request to working build in four to six weeks.",
        },
        {
          title: "Train",
          body: "We teach your builders and your business users: courses, certification, office hours, and a recorded walkthrough for every agent.",
        },
        {
          title: "Hand over",
          body: "A named owner in your business runs the agent, with documentation, a support line to us, and a number to report each month.",
        },
      ],
    },
    whatWeBuild: {
      eyebrow: "WHAT WE BUILD",
      title: "Agents for the work that eats your teams' weeks.",
      items: [
        {
          title: "Document translation and extraction",
          body: "Translates filings and contracts while keeping the original layout, and lifts the figures into Excel.",
        },
        {
          title: "Questionnaires and due diligence",
          body: "Answers investor, vendor, and security questionnaires from approved sources, with a citation on every answer.",
        },
        {
          title: "Contract first-pass review",
          body: "Scores each clause against your playbook and returns a tracked-changes redline with a comment on every change.",
        },
        {
          title: "Employee and HR support",
          body: "Answers policy questions from approved sources for the employee's country, and opens a case when a person must act.",
        },
        {
          title: "Shared inbox triage",
          body: "Sorts incoming requests, drafts replies for staff to approve, and routes exceptions to a named owner.",
        },
        {
          title: "Reporting and summaries",
          body: "Builds the weekly report from your systems, writes the summary, and turns meeting recordings into decisions and tasks.",
        },
      ] as Feature[],
      note: "We build on the tools you already pay for: Microsoft 365 Copilot and Copilot Studio, Claude, Google Workspace with Gemini, and ServiceNow.",
    },
    whyProleptic: {
      eyebrow: "WHY PROLEPTIC",
      title: "Enterprise delivery discipline, without the enterprise timeline.",
      body: "Our team built an enterprise AI agent program from zero: lifecycle, environments, certification, and ten agents in delivery across five business units in five months. We bring that playbook to every client, from growing companies to global enterprises, with a measured result at the end of every engagement.",
      points: [
        "Baseline first. We record how long the task takes today before we build anything.",
        "Test before release. An agent ships only when it stops inventing answers.",
        "People decide. Agents draft, flag, and route. Your experts make the call.",
        "Report the value. Hours saved per agent, converted to dollars, reported to your leadership.",
      ],
      nameNote:
        "Proleptic comes from the Greek prolepsis: acting on the future before it arrives.",
      link: { label: "About the firm", href: "/about" },
    },
    caseStudyBand: {
      eyebrow: "CASE STUDIES",
      title: "AI agents that reached production.",
      body: "Five engagements across tax, finance, legal, HR, and a company-wide delivery program.",
      slugs: ["tax-translation", "investor-questionnaires", "nda-review"],
      cta: { label: "Read all case studies", href: "/case-studies" },
    },
    finalCta: {
      title: "Bring one manual process to a 30-minute scoping call.",
      body: "We will tell you whether an agent fits, what it would take, and what you should measure.",
      primary: { label: "Book a scoping call", href: "/contact" },
      secondary: { label: "Or take the 3-minute AI scorecard", href: "/scorecard" },
    },
  },

  caseStudyUi: {
    problem: "The challenge",
    built: "What we built together",
    approach: "How we worked with the team",
    outcome: "Outcome",
    readMore: "Read the case study",
    functionLabel: "Function",
    platformLabel: "Platform",
    statusLabel: "Status",
  },

  caseStudies: [
    {
      slug: "tax-translation",
      function: "Tax",
      platform: "Microsoft Copilot Studio",
      title: "Multilingual tax filings translated in 15 minutes",
      summary:
        "A regional tax team was spending most of a day on each foreign-language filing. An agent now translates, preserves the layout, and delivers the figures in Excel.",
      metric: "15 min",
      metricLabel: "per document, down from 3 to 8 hours",
      status: "In production",
      problem: [
        "The Asia Pacific tax function received statutory filings in Japanese and French.",
        "Each document took an analyst three to eight hours to translate by hand.",
        "The figures then had to be retyped into Excel before any analysis could start.",
      ],
      built: [
        "An agent that translates each PDF and keeps the original layout intact.",
        "An Excel version of every document, ready for analysis.",
        "Rolled out to the full tax team within the quarter.",
      ],
      approach: [
        "Agreed the business result with the tax lead before any build started.",
        "Set the time baseline with the client's own analytics team.",
        "Delivered training sessions and a recorded walkthrough for every analyst.",
      ],
      outcome:
        "Fifteen minutes per document, down from three to eight hours. The baseline and the result were both measured by the client's analytics team.",
    },
    {
      slug: "investor-questionnaires",
      function: "Finance",
      platform: "Microsoft Copilot Studio",
      title: "Investor due diligence questionnaires drafted in minutes",
      summary:
        "A finance team answered the same questions from scattered sources, with wording that drifted from one questionnaire to the next. An agent now drafts every answer from an approved source, with a citation.",
      metric: "200+",
      metricLabel: "analyst hours a year returned to the team",
      status: "In production",
      problem: [
        "Finance spent four to eight hours a week drafting due diligence answers.",
        "Answers were assembled from disconnected documents and prior submissions.",
        "Wording changed from one questionnaire to the next, which created review risk.",
      ],
      built: [
        "Every question is answered from an approved source and carries a citation.",
        "A no-inference rule: if there is no source, there is no answer, and the blank is routed to a named owner.",
        "Handles Word and Excel questionnaires of fifty questions or more.",
      ],
      approach: [
        "Finance curates the approved answer library the agent draws on.",
        "Every draft ships with a review brief for the finance reviewer.",
        "The finance team runs the agent without the AI team in the loop.",
      ],
      outcome:
        "About 90% of answers right on the first pass, and roughly 200 to 400 analyst hours a year returned to the finance team.",
    },
    {
      slug: "nda-review",
      function: "Legal",
      platform: "Claude",
      title: "NDA first pass in four minutes, with a tracked-changes redline",
      summary:
        "A legal team reviewed hundreds of NDAs a month by hand, with playbook positions living in people's heads. A Claude-based reviewer now scores every clause and returns a redline counsel can accept or reject.",
      metric: "4 min",
      metricLabel: "per first pass, in pilot",
      status: "Pilot, scoring under way",
      problem: [
        "Around 350 NDAs a month, each read and marked up by hand.",
        "Forty-five to ninety minutes for every first pass.",
        "Playbook positions were undocumented and varied by reviewer.",
      ],
      built: [
        "A reviewer that scores each clause green, yellow, or red against the written playbook.",
        "A tracked-changes Word redline with a comment explaining every change.",
        "Replacement language comes only from the approved form, never generated.",
      ],
      approach: [
        "Wrote the playbook down with the legal team's clause owners.",
        "Recorded a walkthrough so counsel install and run the tool themselves.",
        "Counsel mark every flag kept or rejected, which scores the tool's accuracy.",
      ],
      outcome:
        "Four minutes per first pass in pilot. Targets set before the build: 90% of deviations caught, 10% or fewer false flags. Scoring is under way.",
    },
    {
      slug: "hr-policy-agent",
      function: "Human Resources",
      platform: "Microsoft Copilot Studio and ServiceNow",
      title: "One HR agent, the right policy for every country",
      summary:
        "Employees were opening HR cases for questions that policy already answered, and a prior attempt had stalled for four months. We took it over and reached pilot in one month.",
      metric: "1 month",
      metricLabel: "from takeover to pilot",
      status: "Signed off, target of ~10,000 cases a year deflected",
      problem: [
        "Employees raised HR cases for questions the policy library already answered.",
        "Policy differs by country, so a single wrong answer is a compliance risk.",
        "The project had stalled for four months before we were brought in.",
      ],
      built: [
        "Answers only from approved HR sources, selected for the employee's country.",
        "Complaints and safety concerns are routed to people, never handled by the agent.",
        "Step-by-step help inside the HR system, and a case opened whenever HR must act.",
      ],
      approach: [
        "Improved build by build on HR's feedback in a weekly working group.",
        "Handed full documentation to the HR owners.",
        "HR's business lead owns the agent after launch.",
      ],
      outcome:
        "One month from takeover to pilot. Signed off by HR leadership, with a target of about 10,000 HR cases a year deflected.",
    },
    {
      slug: "agent-delivery-program",
      function: "Company-wide",
      platform: "Delivery program",
      title: "An AI agent delivery team, built from zero",
      summary:
        "No agent team, no lifecycle, and no build environment. Five months later: one lifecycle, environments for each business unit, and ten agents in delivery.",
      metric: "10 agents",
      metricLabel: "in delivery across five business units",
      status: "Ongoing",
      problem: [
        "No agent team, lifecycle, or build environment existed.",
        "Business requests waited in a queue for months.",
        "Leadership had no view of what any agent was worth.",
      ],
      built: [
        "One lifecycle for every agent: requirements, build, test, certification, release.",
        "Development and test environments for each business unit.",
        "A tracker with owner, status, and hours saved for every agent.",
      ],
      approach: [
        "Trained two internal builders who now each lead three agents.",
        "One named owner per agent, and certification before production.",
        "The client's IT group adopted the certification model as its own standard.",
      ],
      outcome:
        "Ten agents in delivery across five business units within five months. Each one took four to six weeks to build.",
    },
  ] as CaseStudy[],

  caseStudiesPage: {
    metadata: {
      title: "Case Studies | Proleptic Advisory",
      description:
        "AI agents that reached production: tax translation, investor questionnaires, NDA review, HR policy support, and an enterprise agent delivery program.",
    },
    hero: {
      eyebrow: "CASE STUDIES",
      title: "AI agents that reached production.",
      body: "Five engagements across tax, finance, legal, HR, and a company-wide delivery program. Each one went from request to working build in four to six weeks, and each one has a number the client's own team measured.",
    },
    disclosure:
      "Client names are withheld under confidentiality agreements. Figures are the clients' own baselines, pilot results, and targets, labeled as such.",
    principles: {
      eyebrow: "ON EVERY ENGAGEMENT",
      title: "Four things we do each time.",
      items: [
        {
          title: "Baseline first",
          body: "We record how long the task takes today before we build. The result is then a measurement your own team can check.",
        },
        {
          title: "Test before release",
          body: "We held one agent back until it stopped citing a revenue figure that appeared in none of its sources.",
        },
        {
          title: "People decide",
          body: "Agents draft, flag, and route. Your counsel, HR partners, and analysts make the call.",
        },
        {
          title: "Report the value",
          body: "Hours saved per agent, converted to dollars, reported to your leadership every month.",
        },
      ] as Feature[],
    },
    cta: {
      title: "Have a process like one of these?",
      body: "Bring it to a 30-minute scoping call. We will tell you whether an agent fits and what you should measure.",
      primary: { label: "Book a scoping call", href: "/contact" },
    },
  },

  solutions: {
    metadata: {
      title: "AI Solutions | Proleptic Advisory",
      description:
        "Custom AI agents for document processing, questionnaires, contract review, employee support, and reporting. Built on Microsoft Copilot Studio, Claude, or Gemini, and measured against a baseline.",
    },
    hero: {
      eyebrow: "AI SOLUTIONS",
      title: "AI agents built for your workflows, on the platforms you already own.",
      body: "We design, build, and certify AI agents that finish real tasks end to end. Every build starts with a baseline, is tested against your real documents, and ends with a number your leadership can check.",
      cta: { label: "Book a scoping call", href: "/contact" },
    },
    outcomes: {
      title: "What you get",
      items: [
        "A working agent in four to six weeks, not a slide deck about one.",
        "A measured result: hours saved per agent, against a baseline your team recorded.",
        "Agents that only answer from approved sources, with citations, and route the rest to a person.",
        "Your team owns the agent, the documentation, and the environment. No lock-in.",
      ],
    },
    photo: photos.solutions,
    offerings: {
      title: "Where we focus",
      body: "Our agents target the back-office work that absorbs skilled hours: reading, translating, drafting, checking, and routing.",
      items: [
        {
          title: "Document translation and extraction",
          body: "Statutory filings, contracts, and reports translated with the layout preserved, and the figures delivered in Excel.",
        },
        {
          title: "Questionnaires and due diligence",
          body: "Investor, vendor, security, and compliance questionnaires answered from an approved library, with a citation on every answer and a review brief for the reviewer.",
        },
        {
          title: "Contract first-pass review",
          body: "NDAs, vendor agreements, and standard forms scored clause by clause against your playbook, returned as a tracked-changes redline.",
        },
        {
          title: "Employee and HR support",
          body: "Policy answers for the employee's country, step-by-step help inside your HR system, and a case opened when a person must act.",
        },
        {
          title: "Agent program and governance",
          body: "A lifecycle, environments, certification, and a value tracker so your organization can run many agents, not just one.",
        },
        {
          title: "Reporting and operations",
          body: "Weekly reports built from your systems, inbox triage with drafted replies, and meeting notes turned into decisions and tasks.",
        },
      ] as Feature[],
    },
    process: {
      title: "How a build runs",
      steps: [
        {
          title: "Scope",
          body: "A 30-minute call, then a short discovery with the people who do the work. We agree the business result and record the baseline.",
        },
        {
          title: "Build and test",
          body: "Four to six weeks on your platform, tested against real documents, with a weekly working group for feedback.",
        },
        {
          title: "Certify and release",
          body: "Accuracy targets agreed before the build, a named business owner, and certification before anything reaches production.",
        },
        {
          title: "Measure",
          body: "Hours saved on day 30, then every month through our support program.",
        },
      ],
    },
    proof: {
      eyebrow: "PROOF",
      title: "Agents we have shipped.",
      slugs: ["tax-translation", "nda-review", "hr-policy-agent"],
    },
    cta: {
      title: "Which process should we look at first?",
      body: "Bring one manual process to a scoping call. We will tell you whether an agent fits and what it would take.",
      primary: { label: "Book a scoping call", href: "/contact" },
    },
  } as ServicePage,

  training: {
    metadata: {
      title: "AI Training & Enablement | Proleptic Advisory",
      description:
        "Copilot Studio and Claude academies, builder certification, coaching, and executive briefings so your people can build and run AI agents without outside help.",
    },
    hero: {
      eyebrow: "TRAINING & ENABLEMENT",
      title: "Your people learn to build and run the agents.",
      body: "An agent nobody in your organization can maintain is a liability. We train your builders, your business users, and your leaders, so the capability stays with you after we leave.",
      cta: { label: "Ask about a program", href: "/contact" },
    },
    outcomes: {
      title: "What you get",
      items: [
        "Internal builders who can take an agent from requirements to certified release.",
        "Business users who know what the agent will and will not do, and what to check.",
        "Leaders with a shared language for AI maturity, governance, and value.",
        "Curriculum your corporate university or learning team can run on its own.",
      ],
    },
    photo: photos.training,
    offerings: {
      title: "Programs",
      body: "Every program is hands-on and uses your own documents and platforms. We adapt the curriculum to your learning systems and run it alongside your internal teams.",
      items: [
        {
          title: "Platform academies",
          body: "Multi-session academies on Microsoft Copilot Studio, Claude, and Gemini, designed to run through your corporate university or learning platform.",
        },
        {
          title: "Builder certification",
          body: "An advanced course that certifies builders in how agents are specified, built, tested, and released, aligned to your governance model.",
        },
        {
          title: "Builder coaching",
          body: "Named builders coached one to one until each can lead agents independently. In one program, two builders went on to lead three agents each.",
        },
        {
          title: "Office hours",
          body: "Weekly open sessions for anyone building or using agents, with answers on the spot and patterns shared across teams.",
        },
        {
          title: "Executive briefings",
          body: "Sessions for leadership teams and boards on the four levels of AI at work, what to govern, and how to measure value.",
        },
        {
          title: "Handover kits",
          body: "Documentation and a recorded walkthrough with every agent we build, so the business team can run it from day one.",
        },
      ] as Feature[],
    },
    proof: {
      eyebrow: "PROOF",
      title: "Enablement in practice.",
      slugs: ["agent-delivery-program", "nda-review"],
    },
    cta: {
      title: "Build the capability in-house.",
      body: "Tell us who needs to learn what, and we will propose a program that fits your platforms and your learning systems.",
      primary: { label: "Ask about a program", href: "/contact" },
    },
  } as ServicePage,

  support: {
    metadata: {
      title: "AI Support & Managed Services | Proleptic Advisory",
      description:
        "Monitoring, maintenance, accuracy checks, and monthly value reporting for AI agents in production. A named owner on your side and a named engineer on ours.",
    },
    hero: {
      eyebrow: "SUPPORT & MANAGED AI",
      title: "Agents in production, looked after every month.",
      body: "Launch is the start, not the finish. Sources change, platforms update, and accuracy drifts. Our support program keeps every agent working, measured, and reported to your leadership.",
      cta: { label: "Talk to us about support", href: "/contact" },
    },
    outcomes: {
      title: "What you get",
      items: [
        "A named engineer who knows your agents and a response time you can hold us to.",
        "Monthly accuracy checks against the targets set before each build.",
        "A monthly value report: hours saved per agent, converted to dollars.",
        "A ranked backlog of the next automation candidates, so the program keeps growing.",
      ],
    },
    photo: photos.support,
    offerings: {
      title: "What support covers",
      body: "We support agents we built and agents you built. Each plan has a named business owner on your side and a named engineer on ours.",
      items: [
        {
          title: "Monitoring and maintenance",
          body: "Usage, failures, and platform changes watched for you, with fixes applied before your users notice.",
        },
        {
          title: "Accuracy and source checks",
          body: "Regular tests against the agreed targets, and updates when policies, playbooks, or source documents change.",
        },
        {
          title: "Monthly value reporting",
          body: "Hours saved per agent, converted to dollars, in a one-page report for your leadership team.",
        },
        {
          title: "User support line",
          body: "A direct channel for your business owners and users, with answers in plain language and a fix when one is needed.",
        },
        {
          title: "Continuous improvement",
          body: "One improvement or new automation added each month, prioritized by hours saved.",
        },
        {
          title: "Governance reviews",
          body: "Quarterly reviews of permissions, audit trails, and certification status for every agent in production.",
        },
      ] as Feature[],
    },
    process: {
      title: "How a support plan runs",
      steps: [
        {
          title: "Onboard",
          body: "We document every agent in scope, its owner, its sources, and its accuracy targets.",
        },
        {
          title: "Operate",
          body: "Monitoring, maintenance, and the support line run every day. Issues are logged and resolved against agreed response times.",
        },
        {
          title: "Report",
          body: "A one-page value report each month, and a quarterly governance review with your leadership.",
        },
        {
          title: "Grow",
          body: "One improvement or new automation each month, ranked by the hours it returns.",
        },
      ],
    },
    proof: {
      eyebrow: "PROOF",
      title: "Agents we keep running.",
      slugs: ["investor-questionnaires", "hr-policy-agent"],
    },
    cta: {
      title: "Keep your agents working and measured.",
      body: "Tell us what is in production today, and we will propose a plan with named people and a monthly number.",
      primary: { label: "Talk to us about support", href: "/contact" },
    },
  } as ServicePage,

  scorecard: {
    metadata: {
      title: "AI Maturity Scorecard | Proleptic Advisory",
      description:
        "Ten yes-or-no questions. Three minutes. Find out which of the four levels of AI your organization is at, and what to do next.",
    },
    intro: {
      eyebrow: "AI MATURITY SCORECARD",
      title: "Where does your organization stand on AI?",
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
        description: "You are ahead of most organizations.",
        steps: [
          "Review agent permissions and audit trails every quarter.",
          "Share results with your board.",
          "Look for workflows that cross departments.",
        ],
      },
    ],
    cta: {
      title: "What would you like to do next?",
      book: "Book a free 30-minute review",
    },
    leadForm: {
      title: "Prefer we reach out?",
      fields: {
        name: "Full name",
        email: "Work email",
        company: "Organization",
        role: "Role",
        size: "Organization size",
        tools: "AI tools you pay for",
      },
      sizes: ["Under 50", "50 to 249", "250 to 999", "1,000 to 4,999", "5,000 or more"],
      tools: ["Microsoft Copilot", "ChatGPT", "Claude", "Gemini", "None", "Other"],
      sizePlaceholder: "Select a size",
      consent:
        "Proleptic Advisory may contact me about my results. I can ask to be removed at any time.",
      submit: "Send my results",
      success: "Thank you. Our team will reach out within one business day.",
    },
  },

  about: {
    metadata: {
      title: "About | Proleptic Advisory",
      description:
        "Proleptic Advisory is an AI consultancy that builds, trains, and supports AI agents for organizations worldwide, with a measured result at the end of every engagement.",
    },
    intro: {
      eyebrow: "ABOUT THE FIRM",
      title: "An AI consultancy that measures what it builds.",
      body: "Proleptic Advisory was founded on a simple observation: organizations were paying for AI and could not say what it had saved them. Our team had built an enterprise agent program from zero, with a lifecycle, certification, and a value tracker for every agent, and we saw that the same discipline could serve organizations of every size, without the timeline or the cost of a large consulting firm.",
    },
    whatWeDo: {
      title: "What we do",
      items: [
        {
          title: "AI Solutions",
          body: "Agents for document processing, questionnaires, contract review, employee support, and reporting, built on the platforms you already own.",
        },
        {
          title: "Training & Enablement",
          body: "Academies, builder certification, coaching, and executive briefings so the capability stays with your people.",
        },
        {
          title: "Support & Managed AI",
          body: "Monitoring, accuracy checks, and a monthly value report for every agent in production.",
        },
      ] as Feature[],
    },
    howWeWork: {
      title: "How we work",
      points: [
        "We start with your workflow, not with a tool.",
        "We record the baseline before we build, and we report hours saved from day 30.",
        "Agents draft, flag, and route. Your experts decide.",
        "Your team owns what we build: the agent, the documentation, and the environment. No lock-in.",
        "We build on Microsoft Copilot Studio, Claude, and Google Gemini, and we say which fits before you commit.",
      ],
    },
    whereWeWork: {
      title: "Where we work",
      body: "Proleptic Advisory is headquartered in South Florida and works with clients across the Americas, Europe, and Asia Pacific. Engagements run in person, on Microsoft Teams, or on Google Meet, in your time zone.",
    },
    theName: {
      title: "The name",
      body: "Proleptic comes from the Greek prolepsis: acting on the future before it arrives. That is the job: help leaders act on AI before their competitors do.",
    },
    cta: {
      book: "Book a scoping call",
      scorecard: { label: "Take the scorecard", href: "/scorecard" },
    },
  },

  contact: {
    metadata: {
      title: "Contact | Proleptic Advisory",
      description:
        "Book a 30-minute scoping call, send an email, or message Proleptic Advisory. Headquartered in South Florida, working with clients worldwide.",
    },
    title: "Let's talk.",
    body: "Bring one manual process, and we will tell you whether an agent fits. Meetings in person, on Microsoft Teams, or on Google Meet, in your time zone.",
    options: {
      book: { title: "Book a 30-minute scoping call", cta: "Choose a time" },
      email: { title: "Email", cta: "Write to us" },
      linkedin: { title: "LinkedIn", cta: "View company page" },
    },
    form: {
      title: "Send a message",
      fields: {
        name: "Full name",
        email: "Email",
        company: "Organization",
        message: "Message",
      },
      charCount: "{count} of {max} characters",
      submit: "Send message",
      success: "Thank you. Our team will reply within one business day.",
    },
  },

  privacy: {
    metadata: {
      title: "Privacy Policy | Proleptic Advisory",
      description:
        "What Proleptic Advisory collects through its forms, why, who processes it, and how to ask for deletion.",
    },
    // TODO(owner): have an attorney review before launch
    title: "Privacy policy",
    lastUpdatedLabel: "Last updated",
    lastUpdated: "November 27, 2026",
    contactLine: "Questions or deletion requests:",
    sections: [
      {
        heading: "What we collect",
        body: [
          "We collect only what you type into our forms: your name, email, organization, role, and any message or answers you choose to send. If you use the AI Maturity Scorecard, your answers stay in your browser until you choose to send them to us.",
        ],
      },
      {
        heading: "Why we collect it",
        body: [
          "We use it to reply to you and to follow up on your scorecard result or enquiry.",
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

export function caseStudyBySlug(slug: string): CaseStudy | undefined {
  return site.caseStudies.find((study) => study.slug === slug);
}
