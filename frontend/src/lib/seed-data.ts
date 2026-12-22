export type CourseModeType = "ONLINE" | "CLASSROOM" | "HYBRID";

export interface SyllabusModule {
  module: string;
  title: string;
  topics: string[];
}

export interface CourseFaq {
  question: string;
  answer: string;
}

export interface SeedCategory {
  id: string;
  slug: string;
  name: string;
  shortLabel: string;
  description: string;
  order: number;
  isPublished: boolean;
}

export interface SeedCourse {
  id: string;
  slug: string;
  title: string;
  shortSummary: string;
  description: string;
  categorySlug: string;
  duration: string;
  mode: CourseModeType;
  fee: string;
  level: string;
  badge: string | null;
  outcomes: string[];
  syllabus: SyllabusModule[];
  faqs: CourseFaq[];
  isFeatured: boolean;
  isPublished: boolean;
  order: number;
}

export interface SeedPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  authorName: string;
  readTime: string;
  isPublished: boolean;
  publishedAt: string;
}

export const seedCategories: SeedCategory[] = [
  {
    id: "cat-programs",
    slug: "programs",
    name: "Programs",
    shortLabel: "01 / Career Programs",
    description:
      "Comprehensive multi-month flagship tracks—from Foundation and Certification to Diploma, Master, and AI-powered Advanced Digital Marketing.",
    order: 1,
    isPublished: true,
  },
  {
    id: "cat-marketing",
    slug: "marketing",
    name: "Marketing",
    shortLabel: "02 / Growth & Marketing",
    description:
      "Specialized skill tracks across Performance Marketing, Google Ads, Meta Ads, SEO, Social Media, YouTube, Email, Influencer, and AI-Powered Marketing.",
    order: 2,
    isPublished: true,
  },
  {
    id: "cat-creative-web",
    slug: "creative-and-web",
    name: "Creative & Web",
    shortLabel: "03 / Creative & Web (AI)",
    description:
      "Hands-on visual design, video editing, web design, and WordPress & Shopify store development—every workflow accelerated with practical AI tools.",
    order: 3,
    isPublished: true,
  },
  {
    id: "cat-earn-online",
    slug: "earn-online",
    name: "Earn Online",
    shortLabel: "04 / Independent Income",
    description:
      "Actionable monetization tracks for Freelancing, Affiliate Marketing, Dropshipping, E-commerce Marketing, and Google AdSense publishing.",
    order: 4,
    isPublished: true,
  },
  {
    id: "cat-amazon",
    slug: "amazon",
    name: "Amazon",
    shortLabel: "05 / Amazon Seller Suite",
    description:
      "End-to-end marketplace execution covering Product Research, Listing & SEO, A+ Content, Label Design, Product Video, PPC Ads, and Logistics.",
    order: 5,
    isPublished: true,
  },
];

function buildStandardSyllabus(focusTitle: string, coreTopics: string[]): SyllabusModule[] {
  return [
    {
      module: "Module 01",
      title: `Foundations & Strategy for ${focusTitle}`,
      topics: [
        coreTopics[0] || "Core concepts, ecosystem & buyer psychology",
        "Audience research, goal framing & competitor benchmarking",
        "Setting up workspaces, dashboards & measurement checklists",
      ],
    },
    {
      module: "Module 02",
      title: "Execution, AI Workflows & Tooling",
      topics: [
        coreTopics[1] || "Step-by-step live campaign / asset creation",
        coreTopics[2] || "AI prompts, automation & productivity systems",
        "Quality assurance, troubleshooting & optimization routines",
      ],
    },
    {
      module: "Module 03",
      title: "Live Project, Analytics & Career Readiness",
      topics: [
        "Real-world capstone assignment reviewed by mentors",
        "Reporting, KPI interpretation & client/interview presentation",
        "Portfolio packaging, pricing & next-step roadmap",
      ],
    },
  ];
}

function buildStandardFaqs(title: string, duration: string, mode: CourseModeType): CourseFaq[] {
  const modeLabel =
    mode === "ONLINE"
      ? "online live interactive sessions"
      : mode === "CLASSROOM"
        ? "in-person classroom sessions"
        : "both online live and classroom batches";
  return [
    {
      question: `Who should join ${title}?`,
      answer:
        "This course is designed for students, job seekers, working professionals, freelancers, and business owners who want practical, mentor-guided execution rather than purely theoretical lectures.",
    },
    {
      question: `What is the duration and batch format?`,
      answer: `The program runs for ${duration} and is available through ${modeLabel}, complete with doubt-clearing clinics and guided assignments.`,
    },
    {
      question: "Do I need prior technical or marketing experience?",
      answer:
        "No prior experience is required for foundation and core modules. We start from essential fundamentals and build up to live tools and AI-assisted workflows.",
    },
  ];
}

export const seedCourses: SeedCourse[] = [
  // 1. PROGRAMS
  {
    id: "crs-adv-dm-ai",
    slug: "advanced-digital-marketing-with-ai",
    title: "Advanced Digital Marketing with AI",
    shortSummary:
      "Flagship end-to-end digital marketing program integrating SEO, paid ads, content systems, analytics, and modern AI workflows.",
    description:
      "Our signature comprehensive program built for learners aiming for agency roles, in-house growth teams, or independent consulting. Master search, social, performance ads, analytics, and AI productivity across live projects.",
    categorySlug: "programs",
    duration: "16 Weeks",
    mode: "HYBRID",
    fee: "₹34,999 (Placeholder)",
    level: "Beginner to Pro",
    badge: "Flagship",
    outcomes: [
      "Plan and run full-funnel Google Ads and Meta Ads campaigns",
      "Execute technical, on-page, and local SEO audits with AI workflows",
      "Build conversion tracking with GA4 and Google Tag Manager",
      "Graduate with a mentor-reviewed multi-channel campaign portfolio",
    ],
    syllabus: buildStandardSyllabus("Advanced Digital Marketing with AI", [
      "Digital ecosystem, funnel architecture & buyer journey mapping",
      "SEO, Content, Social Media, Google Ads & Meta Ads execution",
      "AI-assisted copywriting, creative ideation & analytics reporting",
    ]),
    faqs: buildStandardFaqs("Advanced Digital Marketing with AI", "16 Weeks", "HYBRID"),
    isFeatured: true,
    isPublished: true,
    order: 1,
  },
  {
    id: "crs-diploma-dm",
    slug: "diploma-in-digital-marketing",
    title: "Diploma in Digital Marketing",
    shortSummary:
      "Structured 6-month diploma covering full-stack digital marketing, creative production, freelancing, and real client simulations.",
    description:
      "Designed for graduates and career builders seeking deep mastery across organic growth, paid acquisition, storefront optimization, and client communication.",
    categorySlug: "programs",
    duration: "24 Weeks",
    mode: "HYBRID",
    fee: "₹44,999 (Placeholder)",
    level: "Comprehensive",
    badge: "Job Ready",
    outcomes: [
      "Master 12+ core digital marketing channels and analytics tools",
      "Complete two capstone projects across B2C and e-commerce niches",
      "Prepare for industry certifications and structured mock interviews",
    ],
    syllabus: buildStandardSyllabus("Diploma in Digital Marketing", [
      "Websites, WordPress basics, SEO & content strategy",
      "Paid search, paid social, email & retention automation",
      "Freelancing, agency workflows & capstone portfolio defense",
    ]),
    faqs: buildStandardFaqs("Diploma in Digital Marketing", "24 Weeks", "HYBRID"),
    isFeatured: true,
    isPublished: true,
    order: 2,
  },
  {
    id: "crs-master-dm",
    slug: "master-in-digital-marketing",
    title: "Master in Digital Marketing",
    shortSummary:
      "Intensive leadership-ready track blending advanced performance media buying, CRO, e-commerce scaling, and AI automation.",
    description:
      "An extended mastery track tailored for learners who want deeper specialization in scaling budgets, e-commerce growth, marketplace ads, and growth analytics.",
    categorySlug: "programs",
    duration: "32 Weeks",
    mode: "HYBRID",
    fee: "₹54,999 (Placeholder)",
    level: "Advanced",
    badge: "Master Track",
    outcomes: [
      "Architect multi-channel growth strategies for D2C and B2B brands",
      "Audit ad accounts, landing pages, and attribution funnels",
      "Lead campaign strategy, creative briefs, and client reporting",
    ],
    syllabus: buildStandardSyllabus("Master in Digital Marketing", [
      "Growth strategy, unit economics & media mix planning",
      "Advanced Google, Meta & Amazon advertising + CRO",
      "AI marketing automation, agency operations & live capstone",
    ]),
    faqs: buildStandardFaqs("Master in Digital Marketing", "32 Weeks", "HYBRID"),
    isFeatured: false,
    isPublished: true,
    order: 3,
  },
  {
    id: "crs-foundation-dm",
    slug: "foundation-in-digital-marketing",
    title: "Foundation in Digital Marketing",
    shortSummary:
      "Beginner-friendly starter program introducing core digital channels, social content, basic ads, and analytics.",
    description:
      "Ideal for college students, first-time learners, and small business owners who want a clear, practical grounding in how digital marketing drives leads and sales.",
    categorySlug: "programs",
    duration: "8 Weeks",
    mode: "HYBRID",
    fee: "₹14,999 (Placeholder)",
    level: "Beginner",
    badge: "Starter",
    outcomes: [
      "Understand how search, social, content, and paid ads work together",
      "Set up business profiles, landing pages, and basic tracking",
      "Launch your first starter campaign with mentor feedback",
    ],
    syllabus: buildStandardSyllabus("Foundation in Digital Marketing", [
      "Digital channels overview, positioning & customer personas",
      "Social media essentials, SEO basics & starter paid ads",
      "Measuring results & planning your specialization path",
    ]),
    faqs: buildStandardFaqs("Foundation in Digital Marketing", "8 Weeks", "HYBRID"),
    isFeatured: false,
    isPublished: true,
    order: 4,
  },
  {
    id: "crs-online-advanced-dm",
    slug: "online-advanced-digital-marketing",
    title: "Online Advanced Digital Marketing",
    shortSummary:
      "100% live online evening and weekend cohort covering the full Advanced Digital Marketing with AI curriculum from anywhere.",
    description:
      "Built specifically for working professionals and outstation learners who need live mentor-led classes, session recordings, and remote capstone reviews.",
    categorySlug: "programs",
    duration: "16 Weeks",
    mode: "ONLINE",
    fee: "₹29,999 (Placeholder)",
    level: "Beginner to Pro",
    badge: "Live Online",
    outcomes: [
      "Learn live from mentors without commuting or quitting your job",
      "Practice on guided sandbox campaigns and real audit templates",
      "Get 1-on-1 portfolio feedback and career transition guidance",
    ],
    syllabus: buildStandardSyllabus("Online Advanced Digital Marketing", [
      "Remote collaboration tools, digital strategy & AI research",
      "Live walkthroughs of SEO, Meta Ads, Google Ads & GA4",
      "Capstone presentation & remote freelancing / job readiness",
    ]),
    faqs: buildStandardFaqs("Online Advanced Digital Marketing", "16 Weeks", "ONLINE"),
    isFeatured: false,
    isPublished: true,
    order: 5,
  },
  {
    id: "crs-certification-dm",
    slug: "certification-in-digital-marketing",
    title: "Certification in Digital Marketing",
    shortSummary:
      "Focused skill-certification track covering core marketing channels, practical execution, and portfolio assessment.",
    description:
      "A concise, high-impact certification track suited for professionals upgrading their resume or entrepreneurs managing their brand growth in-house.",
    categorySlug: "programs",
    duration: "12 Weeks",
    mode: "HYBRID",
    fee: "₹21,999 (Placeholder)",
    level: "Intermediate",
    badge: "Certified",
    outcomes: [
      "Build hands-on competence in search, social, and paid campaigns",
      "Earn a verified Viralstan Academy completion certificate via project review",
      "Apply AI prompts to cut weekly campaign execution time",
    ],
    syllabus: buildStandardSyllabus("Certification in Digital Marketing", [
      "Core acquisition channels & digital brand positioning",
      "Campaign setup, creative testing & conversion tracking",
      "Final assessment project & certification review",
    ]),
    faqs: buildStandardFaqs("Certification in Digital Marketing", "12 Weeks", "HYBRID"),
    isFeatured: false,
    isPublished: true,
    order: 6,
  },

  // 2. MARKETING
  {
    id: "crs-performance-marketing",
    slug: "performance-marketing",
    title: "Performance Marketing",
    shortSummary:
      "ROI-focused paid acquisition across Meta, Google, funnels, attribution, and creative testing frameworks.",
    description:
      "Learn how performance marketers plan budgets, structure A/B tests, optimize ROAS/CPL, and diagnose drop-offs across ad accounts and landing pages.",
    categorySlug: "marketing",
    duration: "8 Weeks",
    mode: "HYBRID",
    fee: "₹18,999 (Placeholder)",
    level: "Intermediate",
    badge: "High Demand",
    outcomes: [
      "Build full-funnel paid acquisition structures and budget splits",
      "Track conversions accurately with Pixel, CAPI concepts, and GTM",
      "Analyze CPA, ROAS, CTR, and landing page conversion rates",
    ],
    syllabus: buildStandardSyllabus("Performance Marketing", [
      "Unit economics, funnel stages & offer positioning",
      "Multi-channel campaign architecture & creative testing matrices",
      "Scaling budgets, attribution checks & weekly reporting",
    ]),
    faqs: buildStandardFaqs("Performance Marketing", "8 Weeks", "HYBRID"),
    isFeatured: true,
    isPublished: true,
    order: 1,
  },
  {
    id: "crs-google-ads",
    slug: "google-ads",
    title: "Google Ads",
    shortSummary:
      "Master Search, Display, YouTube, Performance Max, keyword intent, bidding strategies, and Quality Score.",
    description:
      "Hands-on training inside Google Ads covering keyword research, match types, negative keyword hygiene, ad extensions, conversion tracking, and PMax best practices.",
    categorySlug: "marketing",
    duration: "6 Weeks",
    mode: "HYBRID",
    fee: "₹12,999 (Placeholder)",
    level: "Beginner to Intermediate",
    badge: null,
    outcomes: [
      "Structure high-intent Search campaigns with tight ad groups",
      "Set up Google Tag Manager conversion events and remarketing",
      "Optimize Quality Score, search terms, and smart bidding",
    ],
    syllabus: buildStandardSyllabus("Google Ads", [
      "Search intent, keyword research & campaign structuring",
      "Responsive search ads, PMax, YouTube & Display setup",
      "Conversion tracking, search term audits & bid optimization",
    ]),
    faqs: buildStandardFaqs("Google Ads", "6 Weeks", "HYBRID"),
    isFeatured: false,
    isPublished: true,
    order: 2,
  },
  {
    id: "crs-meta-ads",
    slug: "meta-ads",
    title: "Meta Ads",
    shortSummary:
      "Create and scale Facebook and Instagram ad campaigns using Advantage+, creative hooks, retargeting, and Pixel setup.",
    description:
      "Practical Meta Ads Manager mastery focused on ad creative strategy, audience testing, lead forms vs landing pages, and troubleshooting ad fatigue.",
    categorySlug: "marketing",
    duration: "6 Weeks",
    mode: "HYBRID",
    fee: "₹12,999 (Placeholder)",
    level: "Beginner to Intermediate",
    badge: null,
    outcomes: [
      "Configure Business Manager, Meta Pixel, and custom events",
      "Write thumb-stopping hooks and brief high-converting creatives",
      "Build prospecting and retargeting sequences that convert",
    ],
    syllabus: buildStandardSyllabus("Meta Ads", [
      "Business Manager setup, Pixel, domains & objective selection",
      "Audience targeting, Advantage+ & creative testing workflows",
      "Metrics diagnosis, retargeting & scaling winning ad sets",
    ]),
    faqs: buildStandardFaqs("Meta Ads", "6 Weeks", "HYBRID"),
    isFeatured: false,
    isPublished: true,
    order: 3,
  },
  {
    id: "crs-seo",
    slug: "seo-search-engine-optimization",
    title: "SEO (Search Engine Optimization)",
    shortSummary:
      "Rank websites organically with keyword clustering, technical audits, on-page optimization, local SEO, and link building.",
    description:
      "Learn modern search optimization from crawlability and Core Web Vitals to search-intent content briefs, schema markup, and Google Search Console diagnostics.",
    categorySlug: "marketing",
    duration: "8 Weeks",
    mode: "HYBRID",
    fee: "₹14,999 (Placeholder)",
    level: "Beginner to Intermediate",
    badge: "Evergreen",
    outcomes: [
      "Run complete technical and on-page SEO audits for real websites",
      "Map keyword clusters to commercial and informational pages",
      "Optimize Google Business Profiles for local search visibility",
    ],
    syllabus: buildStandardSyllabus("SEO", [
      "How search engines crawl, index & rank content",
      "Keyword research, on-page optimization, schema & local SEO",
      "Technical SEO audits, Search Console & ethical link outreach",
    ]),
    faqs: buildStandardFaqs("SEO", "8 Weeks", "HYBRID"),
    isFeatured: false,
    isPublished: true,
    order: 4,
  },
  {
    id: "crs-social-media",
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    shortSummary:
      "Grow brand communities on Instagram, LinkedIn, and Facebook with content pillars, reels hooks, and monthly calendars.",
    description:
      "Turn social channels into consistent brand and lead engines using audience-first content calendars, short-form storytelling, and engagement analytics.",
    categorySlug: "marketing",
    duration: "6 Weeks",
    mode: "HYBRID",
    fee: "₹11,999 (Placeholder)",
    level: "Beginner",
    badge: null,
    outcomes: [
      "Design monthly content pillars tailored to brand voice",
      "Script short-form Reels and LinkedIn carousels that drive saves",
      "Track reach, engagement rate, and profile-to-lead conversion",
    ],
    syllabus: buildStandardSyllabus("Social Media Marketing", [
      "Platform algorithms, brand voice & content pillar planning",
      "Reels scripting, carousel frameworks & community management",
      "Social analytics, scheduling tools & client reporting",
    ]),
    faqs: buildStandardFaqs("Social Media Marketing", "6 Weeks", "HYBRID"),
    isFeatured: false,
    isPublished: true,
    order: 5,
  },
  {
    id: "crs-youtube",
    slug: "youtube-marketing",
    title: "YouTube Growth & Marketing",
    shortSummary:
      "Launch and grow YouTube channels with topic research, high-CTR thumbnails, retention editing, Shorts, and monetization.",
    description:
      "Master the craft and analytics behind YouTube growth—covering packaging, retention curves, YouTube SEO, Shorts funnels, and brand/AdSense monetization.",
    categorySlug: "marketing",
    duration: "6 Weeks",
    mode: "ONLINE",
    fee: "₹11,999 (Placeholder)",
    level: "Beginner to Intermediate",
    badge: null,
    outcomes: [
      "Research high-opportunity video topics and clickable titles",
      "Improve average view duration using hook and pacing frameworks",
      "Optimize YouTube Studio analytics, Shorts, and channel SEO",
    ],
    syllabus: buildStandardSyllabus("YouTube Growth & Marketing", [
      "Niche positioning, topic validation & channel setup",
      "Scripting, thumbnail psychology, Shorts & YouTube SEO",
      "YouTube Studio analytics, monetization & sponsorship readiness",
    ]),
    faqs: buildStandardFaqs("YouTube Growth & Marketing", "6 Weeks", "ONLINE"),
    isFeatured: false,
    isPublished: true,
    order: 6,
  },
  {
    id: "crs-email",
    slug: "email-marketing",
    title: "Email Marketing & Automation",
    shortSummary:
      "Build high-deliverability email lists, automated welcome & cart-recovery flows, segmentation, and lifecycle campaigns.",
    description:
      "Learn how retention marketers turn leads into repeat buyers through clean domain authentication, automated flows, and persuasive lifecycle copy.",
    categorySlug: "marketing",
    duration: "4 Weeks",
    mode: "ONLINE",
    fee: "₹8,999 (Placeholder)",
    level: "Beginner to Intermediate",
    badge: null,
    outcomes: [
      "Configure SPF, DKIM, and DMARC fundamentals for inbox placement",
      "Build welcome, nurture, and abandoned-cart automation flows",
      "Segment subscribers and run A/B tests on subject lines and CTAs",
    ],
    syllabus: buildStandardSyllabus("Email Marketing", [
      "List building, lead magnets & deliverability foundations",
      "Automation flows, behavioral segmentation & copywriting",
      "Open/click analytics, list hygiene & revenue attribution",
    ]),
    faqs: buildStandardFaqs("Email Marketing", "4 Weeks", "ONLINE"),
    isFeatured: false,
    isPublished: true,
    order: 7,
  },
  {
    id: "crs-influencer",
    slug: "influencer-marketing",
    title: "Influencer Marketing",
    shortSummary:
      "Plan creator partnerships from creator vetting and outreach briefs to deliverables, tracking links, and campaign ROI.",
    description:
      "Practical training on running creator-led campaigns for D2C and local brands—spotting fake engagement, negotiating deliverables, and measuring conversions.",
    categorySlug: "marketing",
    duration: "4 Weeks",
    mode: "ONLINE",
    fee: "₹8,999 (Placeholder)",
    level: "Beginner",
    badge: null,
    outcomes: [
      "Vet creators for authentic audience fit and engagement quality",
      "Write clear campaign briefs, usage-rights terms, and contracts",
      "Track creator performance with UTM links and promo codes",
    ],
    syllabus: buildStandardSyllabus("Influencer Marketing", [
      "Creator tiers, niche mapping & authenticity checks",
      "Outreach scripts, campaign briefs & negotiation basics",
      "UGC repurposing, tracking codes & campaign ROI review",
    ]),
    faqs: buildStandardFaqs("Influencer Marketing", "4 Weeks", "ONLINE"),
    isFeatured: false,
    isPublished: true,
    order: 8,
  },
  {
    id: "crs-content-writing",
    slug: "content-writing",
    title: "Content Writing & Copywriting",
    shortSummary:
      "Write persuasive landing pages, SEO blogs, ad copy, and brand scripts enhanced by structured AI editing workflows.",
    description:
      "Develop clear, human-first writing skills for web pages, blogs, email sequences, and ads—using AI as a research assistant without losing brand voice.",
    categorySlug: "marketing",
    duration: "6 Weeks",
    mode: "HYBRID",
    fee: "₹10,999 (Placeholder)",
    level: "Beginner",
    badge: null,
    outcomes: [
      "Write conversion-focused headlines, hero sections, and ad hooks",
      "Structure long-form SEO articles backed by search intent",
      "Edit AI-assisted drafts for accuracy, clarity, and originality",
    ],
    syllabus: buildStandardSyllabus("Content Writing & Copywriting", [
      "Copywriting frameworks (AIDA, PAS), tone & audience research",
      "SEO blog structuring, landing page copy & ad variations",
      "AI-assisted research, editing checklists & writing portfolio",
    ]),
    faqs: buildStandardFaqs("Content Writing & Copywriting", "6 Weeks", "HYBRID"),
    isFeatured: false,
    isPublished: true,
    order: 9,
  },
  {
    id: "crs-ai-powered-dm",
    slug: "ai-powered-digital-marketing",
    title: "AI-Powered Digital Marketing",
    shortSummary:
      "Accelerate campaign research, ad creative testing, SEO briefs, and reporting automation using modern AI tools.",
    description:
      "Built for marketers and founders ready to multiply output without sacrificing quality—learn practical prompt systems, workflow automation, and AI analytics.",
    categorySlug: "marketing",
    duration: "6 Weeks",
    mode: "HYBRID",
    fee: "₹13,999 (Placeholder)",
    level: "Intermediate",
    badge: "AI Focus",
    outcomes: [
      "Build reusable prompt libraries for research, ads, and content",
      "Automate repetitive reporting and lead-enrichment workflows",
      "Use AI responsibly with human brand QA and fact verification",
    ],
    syllabus: buildStandardSyllabus("AI-Powered Digital Marketing", [
      "Prompt engineering fundamentals for marketing teams",
      "AI for SEO briefs, ad variations, creative concepts & email",
      "No-code workflow automation & ethical quality guardrails",
    ]),
    faqs: buildStandardFaqs("AI-Powered Digital Marketing", "6 Weeks", "HYBRID"),
    isFeatured: true,
    isPublished: true,
    order: 10,
  },

  // 3. CREATIVE AND WEB (ALL WITH AI)
  {
    id: "crs-graphic-design-ai",
    slug: "graphic-designing-with-ai",
    title: "Graphic Designing with AI",
    shortSummary:
      "Master visual hierarchy, typography, brand kits, social creatives, and AI image workflows for print and digital.",
    description:
      "Learn core graphic design principles alongside Canva, Photoshop/Illustrator workflows, and AI image generation/editing to deliver agency-grade visuals faster.",
    categorySlug: "creative-and-web",
    duration: "8 Weeks",
    mode: "HYBRID",
    fee: "₹15,999 (Placeholder)",
    level: "Beginner to Intermediate",
    badge: "With AI",
    outcomes: [
      "Apply typography, grid systems, color contrast, and visual hierarchy",
      "Design ad creatives, carousels, brand kits, and packaging mockups",
      "Combine AI image generation with clean manual retouching",
    ],
    syllabus: buildStandardSyllabus("Graphic Designing with AI", [
      "Design principles: layout, color, typography & brand identity",
      "Social creatives, ad banners & AI image generation/editing",
      "Print-ready exports, mockups & Behance/portfolio presentation",
    ]),
    faqs: buildStandardFaqs("Graphic Designing with AI", "8 Weeks", "HYBRID"),
    isFeatured: false,
    isPublished: true,
    order: 1,
  },
  {
    id: "crs-video-editing-ai",
    slug: "video-editing-with-ai",
    title: "Video Editing with AI",
    shortSummary:
      "Edit high-retention Reels, YouTube videos, and product ads using storytelling pacing, motion graphics, and AI tools.",
    description:
      "Hands-on video editing covering timeline workflows, sound design, captions, color correction, and AI-powered clipping, voice cleanup, and B-roll ideation.",
    categorySlug: "creative-and-web",
    duration: "8 Weeks",
    mode: "HYBRID",
    fee: "₹16,999 (Placeholder)",
    level: "Beginner to Intermediate",
    badge: "With AI",
    outcomes: [
      "Edit fast-paced short-form Reels/Shorts and long-form YouTube videos",
      "Use AI transcription, auto-reframe, audio cleanup, and captions",
      "Deliver commercial product promos and UGC-style ad edits",
    ],
    syllabus: buildStandardSyllabus("Video Editing with AI", [
      "Storytelling pacing, B-roll selection & timeline organization",
      "Audio mixing, motion titles, color grading & AI editing tools",
      "Reels/ad hook editing & client-ready export presets",
    ]),
    faqs: buildStandardFaqs("Video Editing with AI", "8 Weeks", "HYBRID"),
    isFeatured: false,
    isPublished: true,
    order: 2,
  },
  {
    id: "crs-web-design-ai",
    slug: "web-designing-with-ai",
    title: "Web Designing with AI",
    shortSummary:
      "Design responsive, conversion-focused websites and landing pages from wireframes to UI systems with AI prototyping.",
    description:
      "Learn modern UI layout, mobile-first spacing, Figma wireframing, landing page UX, and AI-assisted design iteration for business and portfolio websites.",
    categorySlug: "creative-and-web",
    duration: "8 Weeks",
    mode: "HYBRID",
    fee: "₹15,999 (Placeholder)",
    level: "Beginner",
    badge: "With AI",
    outcomes: [
      "Wireframe and design responsive mobile, tablet, and desktop layouts",
      "Create high-converting service and course landing pages",
      "Use AI tools for rapid layout exploration and copy-fit testing",
    ],
    syllabus: buildStandardSyllabus("Web Designing with AI", [
      "UX hierarchy, responsive grids & accessible color systems",
      "Figma components, landing page structure & AI wireframing",
      "Developer handoff, responsive QA & portfolio case study",
    ]),
    faqs: buildStandardFaqs("Web Designing with AI", "8 Weeks", "HYBRID"),
    isFeatured: false,
    isPublished: true,
    order: 3,
  },
  {
    id: "crs-wp-shopify-ai",
    slug: "wordpress-and-shopify-development-with-ai",
    title: "WordPress and Shopify Development with AI",
    shortSummary:
      "Launch fast, SEO-ready business websites on WordPress and conversion-ready e-commerce stores on Shopify using AI.",
    description:
      "Build complete client websites and online stores without getting stuck—covering hosting, themes, WooCommerce/Shopify collections, payment gateways, speed, and AI content setup.",
    categorySlug: "creative-and-web",
    duration: "10 Weeks",
    mode: "HYBRID",
    fee: "₹19,999 (Placeholder)",
    level: "Beginner to Intermediate",
    badge: "With AI",
    outcomes: [
      "Build custom-looking WordPress websites with clean speed and SEO setup",
      "Launch Shopify stores with collections, checkout, and shipping rules",
      "Use AI to speed up product descriptions, FAQs, and basic CSS tweaks",
    ],
    syllabus: buildStandardSyllabus("WordPress & Shopify with AI", [
      "Domains, hosting, SSL & WordPress block/theme architecture",
      "Shopify storefront setup, products, apps & payment gateways",
      "Core Web Vitals speed tuning, security & client handover",
    ]),
    faqs: buildStandardFaqs("WordPress and Shopify Development with AI", "10 Weeks", "HYBRID"),
    isFeatured: true,
    isPublished: true,
    order: 4,
  },

  // 4. EARN ONLINE
  {
    id: "crs-freelancing",
    slug: "freelancing",
    title: "Freelancing Mastery",
    shortSummary:
      "Turn your digital skills into freelance income—covering niche positioning, portfolios, Upwork/Fiverr, outreach, and pricing.",
    description:
      "A practical roadmap to landing your first domestic and international freelance clients, writing winning proposals, scoping deliverables, and managing retainers.",
    categorySlug: "earn-online",
    duration: "6 Weeks",
    mode: "ONLINE",
    fee: "₹9,999 (Placeholder)",
    level: "Beginner",
    badge: "Income Skill",
    outcomes: [
      "Package a clear service offer with value-based pricing",
      "Optimize freelance profiles and write personalized client proposals",
      "Handle discovery calls, contracts, invoicing, and client retention",
    ],
    syllabus: buildStandardSyllabus("Freelancing Mastery", [
      "Service positioning, niche clarity & proof-of-work portfolio",
      "Upwork, Fiverr & LinkedIn cold outreach systems",
      "Proposals, pricing retainers, contracts & client delivery",
    ]),
    faqs: buildStandardFaqs("Freelancing Mastery", "6 Weeks", "ONLINE"),
    isFeatured: false,
    isPublished: true,
    order: 1,
  },
  {
    id: "crs-affiliate-marketing",
    slug: "affiliate-marketing",
    title: "Affiliate Marketing",
    shortSummary:
      "Build ethical, search- and content-driven affiliate assets with niche research, comparison content, and compliance.",
    description:
      "Learn sustainable affiliate marketing built on helpful comparison content, SEO/YouTube traffic, email capture, and transparent conversion tracking.",
    categorySlug: "earn-online",
    duration: "6 Weeks",
    mode: "ONLINE",
    fee: "₹10,999 (Placeholder)",
    level: "Beginner",
    badge: null,
    outcomes: [
      "Select profitable, sustainable affiliate niches and programs",
      "Create high-intent review, comparison, and tutorial content",
      "Track clicks, EPC, and conversions while staying policy-compliant",
    ],
    syllabus: buildStandardSyllabus("Affiliate Marketing", [
      "Affiliate networks, commission models & niche selection",
      "Comparison content funnels via SEO, YouTube & email",
      "Conversion optimization, disclosures & scaling traffic",
    ]),
    faqs: buildStandardFaqs("Affiliate Marketing", "6 Weeks", "ONLINE"),
    isFeatured: false,
    isPublished: true,
    order: 2,
  },
  {
    id: "crs-dropshipping",
    slug: "dropshipping",
    title: "Dropshipping",
    shortSummary:
      "Launch and test e-commerce product stores using supplier vetting, storefront CRO, and paid social testing.",
    description:
      "Understand the real unit economics of dropshipping—product validation, reliable fulfillment partners, clean store design, ad creative testing, and customer support.",
    categorySlug: "earn-online",
    duration: "6 Weeks",
    mode: "ONLINE",
    fee: "₹12,999 (Placeholder)",
    level: "Beginner to Intermediate",
    badge: null,
    outcomes: [
      "Validate winning products using demand and margin calculators",
      "Build trust-driven product pages that reduce cart abandonment",
      "Run structured ad tests and manage supplier fulfillment & returns",
    ],
    syllabus: buildStandardSyllabus("Dropshipping", [
      "Product validation, supplier sourcing & margin math",
      "Storefront setup, product page CRO & payment/COD rules",
      "Ad creative testing, order fulfillment & scaling winners",
    ]),
    faqs: buildStandardFaqs("Dropshipping", "6 Weeks", "ONLINE"),
    isFeatured: false,
    isPublished: true,
    order: 3,
  },
  {
    id: "crs-ecommerce-marketing",
    slug: "ecommerce-marketing",
    title: "E-commerce Marketing",
    shortSummary:
      "Grow D2C and online retail brands through Shopping ads, Meta catalog ads, retention flows, and cart recovery.",
    description:
      "Built for store owners and marketers looking to increase average order value, repeat purchase rate, and profitable customer acquisition for online brands.",
    categorySlug: "earn-online",
    duration: "8 Weeks",
    mode: "HYBRID",
    fee: "₹15,999 (Placeholder)",
    level: "Intermediate",
    badge: null,
    outcomes: [
      "Set up Google Merchant Center, Shopping feeds, and Meta Catalogs",
      "Optimize product pages for higher add-to-cart and checkout rates",
      "Increase LTV with email/WhatsApp post-purchase retention loops",
    ],
    syllabus: buildStandardSyllabus("E-commerce Marketing", [
      "D2C funnel metrics: AOV, CAC, MER & repeat purchase rate",
      "Product feeds, Shopping/Catalog ads & dynamic retargeting",
      "Checkout CRO, retention flows & seasonal sale playbooks",
    ]),
    faqs: buildStandardFaqs("E-commerce Marketing", "8 Weeks", "HYBRID"),
    isFeatured: false,
    isPublished: true,
    order: 4,
  },
  {
    id: "crs-google-adsense",
    slug: "google-adsense",
    title: "Google AdSense Monetization",
    shortSummary:
      "Build policy-compliant niche content websites, grow organic traffic, earn AdSense approval, and optimize ad RPM.",
    description:
      "Learn how digital publishers create valuable niche websites, meet Google AdSense quality and policy guidelines, grow search/Discover traffic, and improve ad placement.",
    categorySlug: "earn-online",
    duration: "5 Weeks",
    mode: "ONLINE",
    fee: "₹8,999 (Placeholder)",
    level: "Beginner",
    badge: null,
    outcomes: [
      "Structure a fast, clean publisher site ready for AdSense approval",
      "Target low-competition, high-RPM informational topics",
      "Optimize Core Web Vitals and ad placements without hurting UX",
    ],
    syllabus: buildStandardSyllabus("Google AdSense Monetization", [
      "Publisher site setup, essential legal pages & E-E-A-T basics",
      "Keyword research for high-volume informational clusters",
      "AdSense approval checklist, ad layout optimization & analytics",
    ]),
    faqs: buildStandardFaqs("Google AdSense Monetization", "5 Weeks", "ONLINE"),
    isFeatured: false,
    isPublished: true,
    order: 5,
  },

  // 5. AMAZON
  {
    id: "crs-amazon-ppc",
    slug: "amazon-ppc",
    title: "Amazon PPC",
    shortSummary:
      "Master Sponsored Products, Sponsored Brands, keyword bidding, ACOS/TACOS control, and search-term harvesting.",
    description:
      "Focused training for Amazon sellers and account managers on structuring profitable ad campaigns, isolating exact-match winners, and cutting wasted spend.",
    categorySlug: "amazon",
    duration: "5 Weeks",
    mode: "HYBRID",
    fee: "₹11,999 (Placeholder)",
    level: "Intermediate",
    badge: "Seller Essential",
    outcomes: [
      "Build clean Auto, Broad, Phrase, and Exact campaign structures",
      "Harvest converting search terms and apply negative keywords",
      "Balance ACOS, TACOS, and organic rank growth",
    ],
    syllabus: buildStandardSyllabus("Amazon PPC", [
      "Amazon ad types, match types & campaign naming hygiene",
      "Launch bidding, search-term reports & negative targeting",
      "Bid optimization, placement modifiers & TACOS reporting",
    ]),
    faqs: buildStandardFaqs("Amazon PPC", "5 Weeks", "HYBRID"),
    isFeatured: true,
    isPublished: true,
    order: 1,
  },
  {
    id: "crs-amazon-seo",
    slug: "amazon-seo",
    title: "Amazon SEO",
    shortSummary:
      "Rank product listings higher on Amazon search with buyer-intent keywords, indexing checks, and conversion signals.",
    description:
      "Understand how Amazon's search ranking algorithm weighs keyword relevance, backend search terms, click-through rate, and unit session percentage.",
    categorySlug: "amazon",
    duration: "4 Weeks",
    mode: "ONLINE",
    fee: "₹8,999 (Placeholder)",
    level: "Beginner to Intermediate",
    badge: null,
    outcomes: [
      "Build master keyword sheets using competitor reverse-ASIN research",
      "Place primary and secondary keywords across title, bullets, and backend",
      "Audit indexing and track organic keyword rank improvements",
    ],
    syllabus: buildStandardSyllabus("Amazon SEO", [
      "Amazon search algorithm signals & relevance vs conversion",
      "Keyword discovery, backend search terms & indexing verification",
      "Rank tracking & post-launch listing optimization",
    ]),
    faqs: buildStandardFaqs("Amazon SEO", "4 Weeks", "ONLINE"),
    isFeatured: false,
    isPublished: true,
    order: 2,
  },
  {
    id: "crs-amazon-a-plus",
    slug: "amazon-a-plus-content",
    title: "Amazon A+ Content",
    shortSummary:
      "Design high-converting A+ Content and Brand Story modules that answer buyer objections and lift session conversion.",
    description:
      "Learn how brand-registered Amazon sellers use A+ layouts, comparison charts, lifestyle callouts, and mobile-first typography to turn browsers into buyers.",
    categorySlug: "amazon",
    duration: "4 Weeks",
    mode: "ONLINE",
    fee: "₹8,999 (Placeholder)",
    level: "Beginner to Intermediate",
    badge: null,
    outcomes: [
      "Plan A+ module wireframes tailored to mobile and desktop shoppers",
      "Design comparison tables and benefit callout banners",
      "Write compliance-safe copy and alt-text for Brand Registry",
    ],
    syllabus: buildStandardSyllabus("Amazon A+ Content", [
      "Buyer psychology, A+ module types & Brand Story setup",
      "Wireframing, visual storytelling & comparison charts",
      "Amazon submission guidelines, alt-text & conversion review",
    ]),
    faqs: buildStandardFaqs("Amazon A+ Content", "4 Weeks", "ONLINE"),
    isFeatured: false,
    isPublished: true,
    order: 3,
  },
  {
    id: "crs-amazon-listing",
    slug: "amazon-product-listing",
    title: "Amazon Product Listing",
    shortSummary:
      "Create compliant, persuasive Amazon listings—titles, bullet points, backend attributes, variations, and image stacks.",
    description:
      "Step-by-step execution inside Seller Central to publish error-free single and parent-child variation listings built to maximize clicks and conversions.",
    categorySlug: "amazon",
    duration: "4 Weeks",
    mode: "HYBRID",
    fee: "₹8,999 (Placeholder)",
    level: "Beginner",
    badge: null,
    outcomes: [
      "Write benefit-driven titles and scannable bullet points",
      "Configure variations, flat files, and category attributes cleanly",
      "Plan a 7-image product gallery stack with infographics",
    ],
    syllabus: buildStandardSyllabus("Amazon Product Listing", [
      "Seller Central catalog basics, GTIN/brand rules & categories",
      "Copywriting for titles, bullets, descriptions & image briefs",
      "Parent-child variations, flat files & listing health fixes",
    ]),
    faqs: buildStandardFaqs("Amazon Product Listing", "4 Weeks", "HYBRID"),
    isFeatured: false,
    isPublished: true,
    order: 4,
  },
  {
    id: "crs-amazon-video",
    slug: "amazon-video-creation",
    title: "Amazon Video Creation",
    shortSummary:
      "Produce conversion-focused Amazon product videos, unboxing demos, and Sponsored Brands video ads.",
    description:
      "Learn how to script, shoot or assemble, and edit crisp 30–45 second product videos that demonstrate value in the first 3 seconds on muted mobile feeds.",
    categorySlug: "amazon",
    duration: "4 Weeks",
    mode: "ONLINE",
    fee: "₹8,999 (Placeholder)",
    level: "Beginner",
    badge: null,
    outcomes: [
      "Script product demo and Sponsored Brands Video ad hooks",
      "Shoot clean tabletop/lifestyle clips or use AI-assisted motion",
      "Add bold on-screen benefit callouts optimized for silent autoplay",
    ],
    syllabus: buildStandardSyllabus("Amazon Video Creation", [
      "Amazon video specs, listing slots & Sponsored Brands Video rules",
      "Scripting 3-second hooks, feature demos & lifestyle framing",
      "Editing, motion callouts, captions & export specifications",
    ]),
    faqs: buildStandardFaqs("Amazon Video Creation", "4 Weeks", "ONLINE"),
    isFeatured: false,
    isPublished: true,
    order: 5,
  },
  {
    id: "crs-amazon-research",
    slug: "amazon-product-research",
    title: "Amazon Product Research",
    shortSummary:
      "Find viable Amazon products by analyzing demand depth, competition gaps, seasonality, margins, and review mining.",
    description:
      "Avoid costly inventory mistakes by mastering structured product validation—combining market demand metrics, landed-cost math, and customer review insights.",
    categorySlug: "amazon",
    duration: "4 Weeks",
    mode: "ONLINE",
    fee: "₹8,999 (Placeholder)",
    level: "Beginner",
    badge: null,
    outcomes: [
      "Evaluate niche demand, BSR stability, and competitor review moats",
      "Calculate realistic FBA fees, ad buffers, and net profit margins",
      "Identify product differentiation opportunities from 1-star reviews",
    ],
    syllabus: buildStandardSyllabus("Amazon Product Research", [
      "Product criteria, category gating & demand validation",
      "Competitor teardowns, review mining & differentiation angles",
      "Landed cost, FBA fee calculators & go/no-go scorecard",
    ]),
    faqs: buildStandardFaqs("Amazon Product Research", "4 Weeks", "ONLINE"),
    isFeatured: false,
    isPublished: true,
    order: 6,
  },
  {
    id: "crs-amazon-logistics",
    slug: "amazon-logistics",
    title: "Amazon Logistics & FBA Operations",
    shortSummary:
      "Manage Amazon FBA, Easy Ship, FNSKU labeling, carton prep, inventory planning, and shipment creation smoothly.",
    description:
      "Practical operations training for Indian and global Amazon sellers—covering FBA inbound shipments, inventory health, stranded stock fixes, and fee minimization.",
    categorySlug: "amazon",
    duration: "4 Weeks",
    mode: "ONLINE",
    fee: "₹8,999 (Placeholder)",
    level: "Beginner to Intermediate",
    badge: null,
    outcomes: [
      "Choose wisely between FBA, Easy Ship, and Self-Ship models",
      "Prepare FNSKU barcodes, box labels, and Send to Amazon workflows",
      "Monitor IPI score, restock limits, and storage fee windows",
    ],
    syllabus: buildStandardSyllabus("Amazon Logistics", [
      "Fulfillment models: FBA, Easy Ship, Seller Flex & Self-Ship",
      "Packaging rules, FNSKU/MRP labeling & Send to Amazon workflow",
      "Inventory forecasting, returns handling & fee reconciliation",
    ]),
    faqs: buildStandardFaqs("Amazon Logistics", "4 Weeks", "ONLINE"),
    isFeatured: false,
    isPublished: true,
    order: 7,
  },
  {
    id: "crs-amazon-label-design",
    slug: "amazon-product-label-design",
    title: "Amazon Product Label Design",
    shortSummary:
      "Design retail-ready product packaging, compliant labels, and 3D hero renders built to stand out in Amazon search.",
    description:
      "Combine packaging design fundamentals with marketplace compliance—typography, dielines, mandatory label elements, and clean 3D packshots for listings.",
    categorySlug: "amazon",
    duration: "4 Weeks",
    mode: "HYBRID",
    fee: "₹9,499 (Placeholder)",
    level: "Beginner",
    badge: null,
    outcomes: [
      "Design shelf- and thumbnail-friendly labels that read clearly on mobile",
      "Structure packaging dielines with mandatory MRP/barcode placement",
      "Generate clean 3D packaging mockups for Amazon main images",
    ],
    syllabus: buildStandardSyllabus("Amazon Product Label Design", [
      "Packaging hierarchy, mobile thumbnail readability & compliance",
      "Dielines, typography, print specs & AI-assisted ideation",
      "3D packshot mockups & print-ready file handoff",
    ]),
    faqs: buildStandardFaqs("Amazon Product Label Design", "4 Weeks", "HYBRID"),
    isFeatured: false,
    isPublished: true,
    order: 8,
  },
];

export const seedPosts: SeedPost[] = [
  {
    id: "post-1",
    slug: "how-ai-is-changing-digital-marketing-careers-in-2026",
    title: "How AI Workflows Are Reshaping Digital Marketing Careers",
    excerpt:
      "Why employers now look for marketers who combine strong fundamentals in SEO, Meta/Google Ads, and analytics with practical AI execution.",
    content: `Artificial intelligence has changed how marketing teams research audiences, draft ad variations, and summarize campaign data—but it has not replaced strategic judgment.

Today's strongest candidates pair core channel mastery (Search, Paid Social, Analytics, and Conversion Rate Optimization) with repeatable AI workflows. Instead of using AI to generate generic copy, effective marketers use structured prompts to cluster keywords, compare competitor positioning, and stress-test landing page objections before spending ad budget.

At Viralstan Academy, every track teaches tool fundamentals first and AI acceleration second—ensuring students understand why a campaign works, how to diagnose metrics when performance dips, and how to present clear results to clients or hiring managers.`,
    category: "AI & Career",
    authorName: "Aarav Sharma",
    readTime: "5 min read",
    isPublished: true,
    publishedAt: "2026-12-10T09:00:00.000Z",
  },
  {
    id: "post-2",
    slug: "choosing-the-right-digital-marketing-program-foundation-vs-diploma",
    title: "Foundation, Certification, or Diploma: Which Marketing Track Fits You?",
    excerpt:
      "A clear comparison of course duration, depth, and project outcomes for students, job switchers, and business owners.",
    content: `Choosing a course starts with your immediate goal. If you run a family business or want to understand digital channels in 8 weeks, a Foundation or focused skill course (like Google Ads or Meta Ads) keeps things direct.

If you are aiming for full-time digital marketing jobs or freelance retainers, a 16-week Advanced Digital Marketing with AI track or 24-week Diploma gives you time to practice multiple channels, build tracking setups, and defend real portfolio projects.

Before enrolling anywhere, ask three questions: Will I work inside live dashboards? Who reviews my assignments? And what portfolio artifacts will I walk away with?`,
    category: "Career Guide",
    authorName: "Simran Kaur",
    readTime: "4 min read",
    isPublished: true,
    publishedAt: "2026-12-14T09:00:00.000Z",
  },
  {
    id: "post-3",
    slug: "amazon-seller-launch-checklist-seo-a-plus-and-ppc",
    title: "The Amazon Launch Playbook: Linking SEO, A+ Content, and PPC",
    excerpt:
      "Why running Amazon PPC before fixing your listing SEO, image stack, and A+ Content wastes ad budget—and how to sequence your launch.",
    content: `Many new Amazon sellers turn on Sponsored Products ads before their listing is retail-ready. When shoppers click an ad and land on an unoptimized title, weak images, or missing A+ Content, conversion rate drops and ACOS climbs quickly.

A clean Amazon launch sequence follows four steps: validate demand and landed margins first, build a keyword-indexed listing with clear benefit infographics, publish mobile-friendly A+ Content that answers buyer questions, and then launch segmented Auto and Exact PPC campaigns.

Reviewing search-term reports weekly lets you move converting queries into exact-match targets and negate irrelevant clicks early.`,
    category: "Amazon Growth",
    authorName: "Neha Gupta",
    readTime: "6 min read",
    isPublished: true,
    publishedAt: "2026-12-18T09:00:00.000Z",
  },
];
