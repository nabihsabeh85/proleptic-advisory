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
    caption: "South Florida, where the firm is based.",
    credit: "Photograph: Nicholas Fuentes, Unsplash",
  },
} satisfies Record<string, Photo>;

export const site = {
  brand: {
    name: "Proleptic Advisory",
    tagline: "Act before the future arrives.",
    serviceArea:
      "Headquartered in South Florida. Working remotely or on site, in your time zone.",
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
      body: "We build AI agents on the platforms you already own, train your people to run them, and report the hours they give back.",
      primary: { label: "See the case studies", href: "/case-studies" },
      secondary: { label: "Take the 3-minute AI scorecard", href: "/scorecard" },
    },
    stats: {
      eyebrow: "RESULTS IN NUMBERS",
      title: "What the teams got back.",
      items: [
        {
          value: "15 min",
          label: "per tax filing translated, down from 3 to 8 hours of manual work",
        },
        {
          value: "~90%",
          label: "of investor questionnaire answers right on the first pass",
        },
        {
          value: "4 min",
          label: "for a first-pass NDA review with a tracked-changes redline, in pilot",
        },
      ] as Stat[],
      note: "Figures come from client baselines, sign-offs, and pilot records. Pilot and target figures are labeled as such in each case study.",
    },
    statement: {
      title: "Statement of hours returned",
      prepared: "Prepared from client baselines and pilot records",
      intro:
        "Each figure below was recorded by the team that did the work. Each line links to its case study.",
      columns: { task: "Engagement", before: "Before", after: "Measured" },
      note: "Pilot and target figures are labeled as such. Published with approval, in anonymized form.",
      link: { label: "All four case studies", href: "/case-studies" },
    },
    services: {
      eyebrow: "WHAT WE DO",
      title: "Three ways we work with you.",
      tabsLabel: "Services",
      items: [
        {
          id: "solutions",
          label: "AI Solutions",
          summary:
            "Agents that finish back-office tasks end to end, built and tested in four to six weeks.",
          points: [
            "Document translation and extraction",
            "Investor, vendor, and security questionnaires",
            "Contract first-pass review",
            "Employee and HR support",
          ],
          link: { label: "Explore AI Solutions", href: "/solutions" },
        },
        {
          id: "training",
          label: "Training",
          summary:
            "Your people learn to build, run, and govern agents, so the capability stays in-house.",
          points: [
            "Hands-on platform training",
            "An advanced builder course",
            "Coaching and weekly office hours",
            "Executive briefings",
          ],
          link: { label: "Explore Training", href: "/training" },
        },
        {
          id: "support",
          label: "Support",
          summary:
            "We monitor every agent in production, check its accuracy, and report its value each month.",
          points: [
            "Monitoring and maintenance",
            "Monthly accuracy checks",
            "A one-page value report",
            "Improvements ranked by hours saved",
          ],
          link: { label: "Explore Support", href: "/support" },
        },
      ],
    },
    explorer: {
      eyebrow: "CASE STUDIES",
      title: "Before and after.",
      intro: "Four engagements. Pick one.",
      tabsLabel: "Case studies",
      before: "Before",
      after: "After",
      built: "What we built",
      readMore: "Read the full case study",
      allLink: { label: "All case studies", href: "/case-studies" },
      items: [
        {
          slug: "tax-translation",
          label: "Tax",
          before: "3 to 8 hours to translate each foreign-language filing by hand.",
          after: "15 minutes, with the layout kept and the figures in Excel.",
          compare: {
            beforeMinutes: 330,
            afterMinutes: 15,
            beforeLabel: "3–8 h",
            afterLabel: "15 min",
          },
        },
        {
          slug: "investor-questionnaires",
          label: "Finance",
          before:
            "4 to 8 hours a week drafting due diligence answers from scattered sources.",
          after:
            "About 90% of answers right on the first pass, and 200 to 400 analyst hours a year returned.",
        },
        {
          slug: "nda-review",
          label: "Legal",
          before: "45 to 90 minutes for every NDA first pass, around 350 a month.",
          after:
            "4 minutes per first pass, with a tracked-changes redline. Pilot figure.",
          compare: {
            beforeMinutes: 67.5,
            afterMinutes: 4,
            beforeLabel: "45–90 min",
            afterLabel: "4 min",
          },
        },
        {
          slug: "hr-policy-agent",
          label: "HR",
          before: "A project that had stalled for four months.",
          after: "Pilot in one month, signed off by HR leadership.",
        },
      ],
    },
    estimator: {
      eyebrow: "ESTIMATE",
      title: "What would one agent give back?",
      intro: "Pick one manual task. Adjust the numbers to match your team.",
      fields: {
        people: "People doing this task",
        hours: "Hours each spends on it per week",
        share: "Share of that time an agent removes",
        rate: "Loaded hourly cost (USD)",
      },
      results: {
        hours: "Hours back per year",
        value: "Value per year",
      },
      note: "This is an estimate. It assumes 46 working weeks. In our case studies, first-pass time fell from hours to minutes, so the 50% default is conservative.",
      cta: { label: "Bring this number to a scoping call", href: "/contact" },
    },
    howWeWork: {
      eyebrow: "HOW WE WORK",
      title: "Request to working agent in four to six weeks.",
      steps: [
        {
          when: "Week 0",
          title: "Discover",
          body: "Agree the result and record today's baseline.",
        },
        {
          when: "From week 1",
          title: "Build",
          body: "Build on your platform, test on your documents.",
        },
        {
          when: "Alongside",
          title: "Train",
          body: "Your builders and users learn as we go.",
        },
        {
          when: "Weeks 4–6",
          title: "Hand over",
          body: "A named owner and a number to report monthly.",
        },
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
    whyProleptic: {
      eyebrow: "WHY PROLEPTIC",
      title: "Enterprise discipline, without the enterprise timeline.",
      points: [
        { title: "Baseline first", body: "We measure today before we build anything." },
        {
          title: "Test before release",
          body: "Accuracy targets are set before the build and met before release.",
        },
        {
          title: "People decide",
          body: "Agents draft, flag, and route. Your experts make the call.",
        },
        {
          title: "Report the value",
          body: "Hours saved per agent, in dollars, every month.",
        },
      ],
      link: { label: "About the firm", href: "/about" },
    },
    finalCta: {
      title: "Bring one manual process to a 30-minute call.",
      body: "We will tell you whether an agent fits and what to measure.",
      primary: { label: "Book a scoping call", href: "/contact" },
    },
  },

  caseStudyUi: {
    problem: "The challenge",
    built: "What we built together",
    approach: "How we worked with the team",
    outcome: "Outcome",
    readMore: "Read the case study",
    functionLabel: "Function",
    statusLabel: "Status",
  },

  caseStudies: [
    {
      slug: "tax-translation",
      function: "Tax",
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
      title: "Investor due diligence questionnaires drafted in minutes",
      summary:
        "A finance team answered the same questions from scattered sources, with wording that drifted from one questionnaire to the next. An agent now drafts every answer from an approved source, with a citation.",
      metric: "~90%",
      metricLabel: "of answers right on the first pass",
      status: "In production",
      problem: [
        "Finance spent four to eight hours a week drafting due diligence answers.",
        "Answers were assembled from disconnected documents and prior submissions.",
        "Wording changed from one questionnaire to the next, which created review risk.",
      ],
      built: [
        "Every question is answered from an approved source and carries a citation.",
        "A no-inference rule. When there is no approved source, the agent leaves the answer blank and routes it to a named owner.",
        "Handles Word and Excel questionnaires of fifty questions or more.",
      ],
      approach: [
        "Finance curates the approved answer library the agent draws on.",
        "Every draft ships with a review brief for the finance reviewer.",
        "The finance team runs the agent on its own.",
      ],
      outcome:
        "About 90% of answers right on the first pass, and roughly 200 to 400 analyst hours a year returned to the finance team.",
    },
    {
      slug: "nda-review",
      function: "Legal",
      title: "NDA first pass in four minutes, with a tracked-changes redline",
      summary:
        "A legal team reviewed hundreds of NDAs a month by hand, with playbook positions living in people's heads. An AI reviewer now scores every clause and returns a redline counsel can accept or reject.",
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
      title: "One HR agent, the right policy for every country",
      summary:
        "Employees were opening HR cases for questions that policy already answered, and a prior attempt had stalled for four months. We took it over and reached pilot in one month.",
      metric: "1 month",
      metricLabel: "from takeover to pilot",
      status: "Pilot, signed off by HR leadership",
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
  ] as CaseStudy[],

  caseStudiesPage: {
    metadata: {
      title: "Case Studies | Proleptic Advisory",
      description:
        "Four AI agents, two in production and two in pilot: tax translation, investor questionnaires, NDA review, and HR policy support.",
    },
    hero: {
      eyebrow: "CASE STUDIES",
      title: "AI agents in production and in pilot.",
      body: "Four engagements across tax, finance, legal, and HR. Each one went from request to working build in four to six weeks. Two are in production and two are in pilot.",
    },
    disclosure:
      "Published with approval, in anonymized form. Figures are the teams' own baselines, pilot results, and targets, labeled as such.",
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
          body: "Accuracy targets are agreed before the build. An agent is released only when it meets them.",
        },
        {
          title: "People decide",
          body: "An agent drafts and flags. Your counsel, HR partners, and analysts make the call.",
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
        "Custom AI agents for document processing, questionnaires, contract review, employee support, and reporting. Built on the platforms you already own, and measured against a baseline.",
    },
    hero: {
      eyebrow: "AI SOLUTIONS",
      title: "AI agents built for your workflows, on the platforms you already own.",
      body: "Each agent finishes a task end to end. We test it on your documents and measure it against a baseline.",
      cta: { label: "Book a scoping call", href: "/contact" },
    },
    outcomes: {
      title: "What you get",
      items: [
        "A working agent in four to six weeks.",
        "Hours saved per agent, measured against a baseline your team recorded.",
        "Agents that answer only from approved sources, cite them, and route everything else to a person.",
      ],
    },
    photo: photos.solutions,
    offerings: {
      title: "Where we focus",
      body: "Back-office work that absorbs skilled hours.",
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
          body: "A release process, test environments, certification, and a value tracker, so your organization can run many agents.",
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
          body: "Four to six weeks on your platform. We test against your real documents and meet a working group each week for feedback.",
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
      title: "Agents we have built.",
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
        "Hands-on platform training, an advanced builder course, coaching, and executive briefings so your people can build and run AI agents without outside help.",
    },
    hero: {
      eyebrow: "TRAINING & ENABLEMENT",
      title: "Your people learn to build and run the agents.",
      body: "We train your builders, users, and leaders so the capability stays with you after we leave.",
      cta: { label: "Ask about a program", href: "/contact" },
    },
    outcomes: {
      title: "What you get",
      items: [
        "Internal builders who can take an agent from requirements to a tested release.",
        "Business users who know what the agent will and will not do, and what to check.",
        "Leaders who can say where the company stands on AI, what to govern, and how value is measured.",
      ],
    },
    photo: photos.training,
    offerings: {
      title: "Programs",
      body: "Hands-on, on your own documents and platforms.",
      items: [
        {
          title: "Platform training",
          body: "Multi-session, hands-on training on the AI platforms your team already has, run live or through your own learning system.",
        },
        {
          title: "Builder course",
          body: "An advanced course in how agents are specified, built, tested, and released, aligned to your governance model.",
        },
        {
          title: "Builder coaching",
          body: "Named builders coached one to one until each can lead an agent on their own.",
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
      slugs: ["nda-review", "tax-translation"],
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
        "Monitoring, maintenance, accuracy checks, and monthly value reporting for AI agents in production. A named owner on your side and a named contact on ours.",
    },
    hero: {
      eyebrow: "SUPPORT & MANAGED AI",
      title: "Agents in production, looked after every month.",
      body: "Sources change and accuracy drifts. We keep every agent working and measured, and we report on it each month.",
      cta: { label: "Talk to us about support", href: "/contact" },
    },
    outcomes: {
      title: "What you get",
      items: [
        "A named contact who knows your agents, and response times agreed before we start.",
        "Monthly accuracy checks against the targets set before each build.",
        "A monthly value report: hours saved per agent, converted to dollars.",
      ],
    },
    photo: photos.support,
    offerings: {
      title: "What support covers",
      body: "For agents we built and agents you built.",
      items: [
        {
          title: "Monitoring and maintenance",
          body: "Usage, failures, and platform changes watched for you, with fixes agreed with your owner.",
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
          title: "Support channel",
          body: "A direct channel for your business owners and users, with answers in plain language and a fix when one is needed.",
        },
        {
          title: "Continuous improvement",
          body: "Improvements and new automations, prioritized by hours saved.",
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
          body: "Monitoring, maintenance, and the support channel run through the month. Issues are logged and resolved against agreed response times.",
        },
        {
          title: "Report",
          body: "A one-page value report each month, and a quarterly governance review with your leadership.",
        },
        {
          title: "Grow",
          body: "Improvements and new automations, ranked by the hours they return.",
        },
      ],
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
        description:
          "AI runs whole workflows for you, with people approving the key steps.",
        steps: [
          "Review agent permissions and audit trails every quarter.",
          "Share results with your board.",
          "Look for workflows that cross departments.",
        ],
      },
    ],
    cta: {
      title: "What would you like to do next?",
      book: "Book a 30-minute scoping call",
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
      title: "An AI consultancy that measures what it builds.",
      body: "Every agent we build has to show up in a number your own team can check.",
    },
    letter: {
      label: "A note from the firm",
      salutation: "To the person deciding whether to bring us in,",
      paragraphs: [
        "Most organizations are now paying for AI. Few can say what it saved them last month. One 2025 MIT study found that about 5% of enterprise AI pilots led to rapid revenue growth.",
        "We started on the inside of that problem. Before this firm existed, our team built an agent program for a large enterprise. Nothing was in place when we began, and business requests had been waiting for months.",
        "Three habits made those agents last. Record how long the task takes before building anything. Give one person in the business ownership of the result. Send leadership a number every month.",
        "Proleptic Advisory brings those habits to companies that do not have an AI department. We build on the platforms you already pay for, and a first agent takes four to six weeks. Your people learn to run it while we build.",
        "If that is the help you are looking for, bring one manual process to a 30-minute call. We will tell you whether an agent fits, and we will say so if it does not.",
      ],
      signature: "Proleptic Advisory",
      place: "South Florida",
      postscriptLabel: "P.S.",
      postscript:
        "The name comes from the Greek prolepsis, acting on the future before it arrives. Our job is to help leaders act on AI before their competitors do.",
      source: "Source: MIT NANDA, The GenAI Divide: State of AI in Business 2025.",
    },
    facts: {
      title: "The firm at a glance",
      items: [
        { label: "Based in", value: "South Florida" },
        { label: "Builds on", value: "The platforms you already own" },
        { label: "A typical build", value: "Four to six weeks" },
        { label: "Reports", value: "Hours saved per agent, every month" },
        { label: "Meets", value: "In person, on Microsoft Teams, or on Google Meet" },
      ],
    },
    beliefs: {
      title: "What we believe.",
      items: [
        {
          title: "A number, or it did not happen.",
          body: "We record how long the task takes today before we build. The result is then a measurement your own team can check.",
        },
        {
          title: "Start with what you own.",
          body: "We start with your workflow and the platforms you already pay for, and we say which one fits before you commit.",
        },
        {
          title: "People decide.",
          body: "An agent drafts and flags. Your own experts make the call.",
        },
        {
          title: "You should not need us forever.",
          body: "Your team owns everything we build, and we train a named owner to run it.",
        },
      ] as Feature[],
    },
    refusals: {
      title: "What we will not do.",
      items: [
        {
          title: "Build before there is a baseline.",
          body: "If nobody can say how long the task takes today, we measure that first.",
        },
        {
          title: "Let an agent answer without a source.",
          body: "When there is no approved source, the agent leaves the answer blank and sends the question to a named person.",
        },
        {
          title: "Call a pilot a result.",
          body: "Pilot and target figures are labeled as such, on this site and in your monthly report.",
        },
        {
          title: "Sell you a tool you do not need.",
          body: "We start from the workflow. If an agent does not fit, we say so on the first call.",
        },
      ] as Feature[],
    },
    fit: {
      title: "Is this for you?",
      yes: {
        title: "A good fit",
        items: [
          "You pay for AI tools and cannot name the hours they saved.",
          "One manual process costs your skilled people hours every week.",
          "Someone in the business will own the result.",
        ],
      },
      no: {
        title: "Not yet",
        items: [
          "You want a presentation about AI rather than a working agent.",
          "You do not have a specific process in mind yet.",
          "Nobody on your side can own the agent after handover.",
        ],
        link: { label: "Start with the 3-minute scorecard", href: "/scorecard" },
      },
    },
    whatWeDo: {
      title: "What we do.",
      items: [
        {
          title: "AI Solutions",
          body: "Agents for document processing, questionnaires, contract review, employee support, and reporting, built on the platforms you already own.",
        },
        {
          title: "Training & Enablement",
          body: "Platform training, a builder course, coaching, and executive briefings so the capability stays with your people.",
        },
        {
          title: "Support & Managed AI",
          body: "Monitoring, accuracy checks, and a monthly value report for every agent in production.",
        },
      ] as Feature[],
    },
    whereWeWork: {
      title: "Where we work.",
      body: "Proleptic Advisory is headquartered in South Florida and takes on engagements anywhere. Meetings run in person, on Microsoft Teams, or on Google Meet, in your time zone.",
    },
    cta: {
      title: "Bring one manual process to a 30-minute call.",
      body: "We will tell you whether an agent fits and what to measure.",
      book: "Book a scoping call",
      scorecard: { label: "Take the scorecard", href: "/scorecard" },
    },
  },

  contact: {
    metadata: {
      title: "Contact | Proleptic Advisory",
      description:
        "Book a 30-minute scoping call, send an email, or message Proleptic Advisory. Headquartered in South Florida, working in your time zone.",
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
