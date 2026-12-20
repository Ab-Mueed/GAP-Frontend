import type {
  AdminAccessMember,
  AdminAlumniSubmission,
  AdminApplicationItem,
  AdminMentorSubmission,
  ApplicationStepId,
  ArchivedApplication,
  CommunityThread,
  CommunityTopic,
  FieldLabels,
  FooterColumn,
  HeroDirection,
  Journey,
  JourneySectionLabels,
  Mentor,
  NavItem,
  PlatformPillar,
  Program,
  ResourceFeatureCard,
  ReviewFeedback,
  SampleAccount,
  Scholarship,
  ScreenDefinition,
  ScreenGroup,
} from "@/types/keigap";

export const ROUTES = {
  home: "/",
  programs: "/programs",
  saved: "/saved",
  mentors: {
    public: "/mentors",
    apply: "/mentors/apply",
  },
  member: {
    mentors: "/member/mentors",
    mentorProfile: (id: string) => `/member/mentors/${id}`,
  },
  scholarships: "/scholarships",
  community: "/community",
  resources: "/resources",
  guide: "/member/guide",
  alumni: "/member/alumni",
  alumniStory: (id: string) => `/member/alumni/${id}`,
  compare: "/member/compare",
  journeyEdit: "/member/journey-edit",
  journeyFiles: "/member/journey-files",
  myJourneys: "/member/my-journeys",
  messages: "/member/messages",
  signin: "/signin",
  signup: "/signup",
  welcome: "/welcome",
  membership: {
    gate: "/membership",
    application: "/membership/application",
    academics: "/membership/academics",
    interview: "/membership/interview",
    documents: "/membership/documents",
    submit: "/membership/submit",
    status: "/membership/status",
    archived: "/membership/archived",
  },
  admin: {
    root: "/admin",
    application: (id: string) => `/admin/applications/${id}`,
    alumni: "/admin/alumni",
    mentors: "/admin/mentors",
    access: "/admin/access",
  },
} as const;

export const SITE_CONFIG = {
  version: 1,
  brand: "keigap",
  accent: "#215d49",
  tagline: "From Kashmir to the world.",
  description:
    "Find your degree. Meet people who have been there. Build your next step from Kashmir to the world.",
} as const;

export const SCREENS: readonly ScreenDefinition[] = [
  {
    id: "screens",
    name: "All screens",
    group: "Studio",
    title: "A screen for every step",
    description:
      "Explore the complete website. Open a screen, try the sample workflow, or customize its content.",
    cta: "Open screen",
  },
  {
    id: "home",
    name: "Homepage",
    group: "Discover",
    title: "Your next chapter, beyond borders.",
    description:
      "Find your degree. Meet people who have been there. Build your next step from Kashmir to the world.",
    cta: "Find programmes",
  },
  {
    id: "welcome",
    name: "Welcome dialog",
    group: "Discover",
    title: "A first step towards your next chapter.",
    description:
      "Create a temporary account and tell us about your plans. You can browse general pages before applying.",
    cta: "Start your application",
  },
  {
    id: "signin",
    name: "Sign in",
    group: "Discover",
    title: "Welcome back to keigap.",
    description: "Continue to your account or explore the application process.",
    cta: "Continue with sample account",
  },
  {
    id: "programs",
    name: "Programme search",
    group: "Discover",
    title: "Find a place to grow.",
    description:
      "Explore overseas bachelor’s and master’s pathways. Confirm requirements with the official university.",
    cta: "Find programmes",
  },
  {
    id: "program",
    name: "Programme overview",
    group: "Discover",
    title: "Computer Science",
    description:
      "An illustrative programme starting point. Always confirm the specific programme and intake with the university.",
    cta: "University website",
  },
  {
    id: "saved",
    name: "Saved programmes",
    group: "Discover",
    title: "Your shortlist",
    description:
      "Keep your starting points together as you explore your options.",
    cta: "Explore programmes",
  },
  {
    id: "mentors",
    name: "Mentor directory",
    group: "Discover",
    title: "A conversation can open a door.",
    description:
      "Meet students and alumni who choose to share their experience. All profiles here are fictional examples.",
    cta: "Create your profile",
  },
  {
    id: "mentor",
    name: "Mentor profile",
    group: "Discover",
    title: "Meet your next connection",
    description:
      "Learn about a mentor’s experience before starting a conversation.",
    cta: "Say hello",
  },
  {
    id: "profile",
    name: "My profile",
    group: "Discover",
    title: "Let’s introduce you.",
    description:
      "Choose the profile information you want to display in the community.",
    cta: "Save profile",
  },
  {
    id: "member-gate",
    name: "Member access gate",
    group: "Membership",
    title: "A head start for permanent members.",
    description:
      "Resources, Scholarships, Community and member contact unlock after application approval.",
    cta: "Start your application",
  },
  {
    id: "application",
    name: "About you",
    group: "Membership",
    title: "Tell us about yourself.",
    description:
      "Create your temporary membership and save your application as you go.",
    cta: "Save and continue",
  },
  {
    id: "academics",
    name: "Academic details",
    group: "Membership",
    title: "Your academic background",
    description:
      "Use your current results if you have not graduated. Approval requires a verified academic percentage of at least 75%.",
    cta: "Save and continue",
  },
  {
    id: "interview",
    name: "Written questionnaire",
    group: "Membership",
    title: "Your written interview",
    description:
      "Answer in your own words. Save your answers and return when you are ready.",
    cta: "Save and continue",
  },
  {
    id: "documents",
    name: "Academic documents",
    group: "Membership",
    title: "Your supporting documents",
    description:
      "Add your transcript or latest marksheet. Graduated applicants also need their qualification certificate.",
    cta: "Review application",
  },
  {
    id: "submit",
    name: "Review and submit",
    group: "Membership",
    title: "Ready for the next step?",
    description:
      "Check your answers, documents and declaration before sending the application for review.",
    cta: "Submit application",
  },
  {
    id: "status",
    name: "Application status",
    group: "Membership",
    title: "Your application",
    description:
      "Follow your membership progress and read the reviewer’s feedback.",
    cta: "Continue application",
  },
  {
    id: "archived",
    name: "Archived and reapply",
    group: "Membership",
    title: "A new attempt starts here.",
    description:
      "Read the decision, revise your details and apply again. Rejected evidence has a 30-day retention period.",
    cta: "Revise and reapply",
  },
  {
    id: "scholarships",
    name: "Scholarships",
    group: "Member spaces",
    title: "Find support for your ambitions.",
    description:
      "Start with official funding providers. A listing does not mean an award is currently open.",
    cta: "Visit official website",
  },
  {
    id: "resources",
    name: "Resources",
    group: "Member spaces",
    title: "Build on the journeys before yours.",
    description:
      "Learn from alumni, compare their experiences and find practical resources for your next step.",
    cta: "Explore the Alumni Library",
  },
  {
    id: "guide",
    name: "Guide and checklist",
    group: "Member spaces",
    title: "Your application, step by step",
    description:
      "An eight-step guide to organize your preparation. Progress in this prototype stays in your browser.",
    cta: "Save checklist",
  },
  {
    id: "alumni",
    name: "Alumni Library",
    group: "Member spaces",
    title: "Someone’s experience. Your head start.",
    description:
      "Read sample application journeys shared in the same structure, so you can compare useful details.",
    cta: "Share your journey",
  },
  {
    id: "story",
    name: "Alumni journey",
    group: "Member spaces",
    title: "A master’s journey in Germany",
    description:
      "A fictional example of a structured contribution. This is experience, not current official guidance.",
    cta: "Compare journeys",
  },
  {
    id: "compare",
    name: "Compare journeys",
    group: "Member spaces",
    title: "Learn from different paths.",
    description:
      "Compare two or three published sample journeys using the same sections.",
    cta: "Choose journeys",
  },
  {
    id: "journey-edit",
    name: "Contribution editor",
    group: "Member spaces",
    title: "Pass your experience forward.",
    description:
      "Use the shared template. Save a draft, add redacted materials and submit for review.",
    cta: "Submit for review",
  },
  {
    id: "journey-files",
    name: "Alumni attachments",
    group: "Member spaces",
    title: "Share a useful starting point.",
    description:
      "Add optional redacted CVs, statements or reusable templates you have permission to share.",
    cta: "Save attachments",
  },
  {
    id: "my-journeys",
    name: "My contributions",
    group: "Member spaces",
    title: "Your shared journeys",
    description:
      "Return to drafts and read reviewer feedback on your submitted contributions.",
    cta: "New journey",
  },
  {
    id: "community",
    name: "Community questions",
    group: "Member spaces",
    title: "Your questions belong here.",
    description:
      "From application preparation to student life. Learn together, one conversation at a time.",
    cta: "Ask a question",
  },
  {
    id: "thread",
    name: "Discussion thread",
    group: "Member spaces",
    title: "A little guidance goes a long way.",
    description:
      "Share your experience and keep private identifiers out of the discussion.",
    cta: "Post reply",
  },
  {
    id: "messages",
    name: "Private messages",
    group: "Member spaces",
    title: "Keep the conversation going.",
    description:
      "Try a fictional conversation. Messages in this prototype stay on your device and contact nobody.",
    cta: "Send message",
  },
  {
    id: "admin-applications",
    name: "Application queue",
    group: "Administration",
    title: "Student applications",
    description:
      "Review written answers and academic evidence before deciding membership.",
    cta: "Review application",
  },
  {
    id: "admin-review",
    name: "Application review",
    group: "Administration",
    title: "Review a student application",
    description:
      "Check the result, conversion basis and supporting evidence before approving.",
    cta: "Approve membership",
  },
  {
    id: "admin-alumni",
    name: "Alumni review queue",
    group: "Administration",
    title: "Review shared experience",
    description:
      "Check usefulness, personal information and sharing rights before publication.",
    cta: "Approve and publish",
  },
  {
    id: "admin-mentors",
    name: "Mentor review queue",
    group: "Administration",
    title: "Mentor applications",
    description:
      "Verify volunteer mentor university details and introductions before adding them to the member directory.",
    cta: "Approve mentor",
  },
  {
    id: "admin-access",
    name: "Administrator access",
    group: "Administration",
    title: "Manage administrator access",
    description:
      "Owner-only access management. All changes here affect the sample list only.",
    cta: "Add administrator",
  },
  {
    id: "imports",
    name: "Content import review",
    group: "Planned",
    title: "From source material to useful resources.",
    description:
      "Preview a structured candidate from an approved source, then review before member publication.",
    cta: "Approve candidate",
  },
  {
    id: "allocation",
    name: "Cohort and mentor allocation",
    group: "Planned",
    title: "Support with room to grow.",
    description:
      "Check cohort selection, mentor consent, fit and available capacity.",
    cta: "Reserve assignment",
  },
  {
    id: "plan",
    name: "Preparation plan",
    group: "Planned",
    title: "Your preparation, in one place.",
    description:
      "Work on research, exams and documents in parallel, with mentor feedback.",
    cta: "Add task",
  },
  {
    id: "tracker",
    name: "Applications and outcomes",
    group: "Planned",
    title: "Every application has its own story.",
    description:
      "Track submissions, funding outcomes and fee support separately.",
    cta: "Add application",
  },
  {
    id: "notifications",
    name: "Notification centre",
    group: "Planned",
    title: "Stay close to your next step.",
    description:
      "Illustrative delivery states. A delayed notification does not undo an approved decision.",
    cta: "Mark all read",
  },
  {
    id: "chatbot",
    name: "Guidance chatbot",
    group: "Planned",
    title: "A little clarity, when you need it.",
    description:
      "A scripted prototype using approved sample guides. No AI service is connected.",
    cta: "Ask a question",
  },
] as const;

export const FIELD_LABELS: FieldLabels = {
  name: "Full name",
  location: "Home city or district",
  phone: "Phone (optional)",
  degree: "Intended degree",
  subject: "Intended subject",
  countries: "Countries you are considering",
  qualification: "Latest qualification",
  institution: "School or university",
  score: "Score achieved",
  scale: "Grading scale",
  graduation: "Expected graduation date",
  equivalent: "Institution’s equivalent percentage",
  basis: "Official conversion basis",
  bio: "A short introduction",
  university: "University",
  country: "Country",
};

export const PROGRAMS: readonly Program[] = [
  {
    id: "edinburgh",
    name: "Computer Science",
    university: "University of Edinburgh",
    city: "Edinburgh",
    country: "United Kingdom",
    degree: "Bachelor’s",
    subject: "Technology",
    url: "https://www.ed.ac.uk/studying/undergraduate",
    monogram: "E",
    monogramTone: "rose",
  },
  {
    id: "twente",
    name: "Computer Science",
    university: "University of Twente",
    city: "Enschede",
    country: "Netherlands",
    degree: "Master’s",
    subject: "Technology",
    url: "https://www.utwente.nl/en/education/master/",
    monogram: "ut",
    monogramTone: "slate",
  },
  {
    id: "aalto",
    name: "Design",
    university: "Aalto University",
    city: "Espoo",
    country: "Finland",
    degree: "Master’s",
    subject: "Arts & design",
    url: "https://www.aalto.fi/en/study-at-aalto",
    monogram: "A!",
    monogramTone: "amber",
  },
  {
    id: "melbourne",
    name: "Commerce",
    university: "University of Melbourne",
    city: "Melbourne",
    country: "Australia",
    degree: "Bachelor’s",
    subject: "Business",
    url: "https://study.unimelb.edu.au/",
    monogram: "M",
    monogramTone: "slate",
  },
  {
    id: "ubc",
    name: "Environmental Studies",
    university: "University of British Columbia",
    city: "Vancouver",
    country: "Canada",
    degree: "Bachelor’s",
    subject: "Environment",
    url: "https://you.ubc.ca/programs/",
    monogram: "UBC",
    monogramTone: "sage",
  },
  {
    id: "leiden",
    name: "International Relations",
    university: "Leiden University",
    city: "Leiden",
    country: "Netherlands",
    degree: "Master’s",
    subject: "Social sciences",
    url: "https://www.universiteitleiden.nl/en/education/study-programmes",
    monogram: "L",
    monogramTone: "rose",
  },
] as const;

export const MENTORS: readonly Mentor[] = [
  {
    id: "m1",
    name: "Zoya Mir",
    country: "Germany",
    university: "Technical University of Munich",
    degree: "Master’s",
    subject: "Computer science",
    role: "Volunteer mentor",
    bio: "Happy to share an example of how to organize your shortlist.",
    capacity: 3,
    max: 5,
  },
  {
    id: "m2",
    name: "Sameer Khan",
    country: "Netherlands",
    university: "University of Twente",
    degree: "Master’s",
    subject: "Engineering",
    role: "Volunteer mentor",
    bio: "Interested in supporting students with application planning.",
    capacity: 2,
    max: 4,
  },
  {
    id: "m3",
    name: "Inaya Dar",
    country: "Canada",
    university: "University of British Columbia",
    degree: "Bachelor’s",
    subject: "Environmental studies",
    role: "Member",
    bio: "Sharing sample advice on researching programmes.",
    capacity: 4,
    max: 4,
  },
] as const;

export const SCHOLARSHIPS: readonly Scholarship[] = [
  {
    name: "DAAD funding directory",
    country: "Germany",
    description:
      "Official scholarships and funding information for study in Germany.",
    url: "https://www.daad.de/en/studying-in-germany/scholarships/",
  },
  {
    name: "Chevening Scholarships",
    country: "United Kingdom",
    description: "Official eligibility and application guidance for Chevening.",
    url: "https://www.chevening.org/scholarships/",
  },
  {
    name: "Erasmus Mundus Joint Masters",
    country: "Europe",
    description: "Official information on joint master’s opportunities.",
    url: "https://erasmus-plus.ec.europa.eu/opportunities/individuals/students/erasmus-mundus-joint-masters",
  },
  {
    name: "MEXT Scholarships",
    country: "Japan",
    description: "Official Japanese Government scholarship pathways.",
    url: "https://www.studyinjapan.go.jp/en/planning/scholarships/mext-scholarships/",
  },
] as const;

export const JOURNEYS: readonly Journey[] = [
  {
    id: "j1",
    title: "A master’s journey in Germany",
    author: "Anonymous sample alumnus",
    country: "Germany",
    university: "Technical University of Munich",
    degree: "Master’s",
    subject: "Computer science",
    intake: "2025 example",
    background:
      "I began with a computing degree and wanted to explore research.",
    shortlist:
      "I compared modules, research fit and living costs before shortlisting.",
    timeline:
      "I worked backwards from the official deadlines and asked referees early.",
    application:
      "I prepared transcripts, references and a statement in my own voice.",
    funding:
      "I researched official funding providers and made a backup budget.",
    costs:
      "Illustrative experience only. Record actual amounts with currency and year.",
    arrival:
      "I researched housing and visa instructions using official sources.",
    lessons:
      "A clear checklist and early feedback helped me avoid rushed decisions.",
  },
  {
    id: "j2",
    title: "Finding a path in the Netherlands",
    author: "Sample alumnus",
    country: "Netherlands",
    university: "University of Twente",
    degree: "Master’s",
    subject: "Engineering",
    intake: "2025 example",
    background:
      "I wanted to connect engineering study with practical projects.",
    shortlist:
      "Course content and project opportunities shaped my decisions.",
    timeline:
      "I used weekly preparation targets and checked deadlines regularly.",
    application:
      "I asked a mentor for feedback and kept document versions organized.",
    funding:
      "I checked award eligibility separately from programme eligibility.",
    costs:
      "I budgeted for housing and setup costs. These are sample reflections.",
    arrival: "I researched accommodation before accepting an offer.",
    lessons:
      "Ask specific questions and keep copies of each submitted document.",
  },
  {
    id: "j3",
    title: "An undergraduate starting point in Canada",
    author: "Sample student",
    country: "Canada",
    university: "University of British Columbia",
    degree: "Bachelor’s",
    subject: "Environmental studies",
    intake: "2025 example",
    background:
      "I applied while completing school and used my latest marksheets.",
    shortlist:
      "I compared entry requirements, subjects and affordability.",
    timeline: "I allowed time for school records and references.",
    application: "I checked instructions carefully for each programme.",
    funding: "I kept a separate scholarship deadline list.",
    costs:
      "Use official tuition and realistic living-cost research for your own plan.",
    arrival:
      "I reviewed official study-permit and university arrival guidance.",
    lessons:
      "Start from verified requirements rather than assuming every university is the same.",
  },
] as const;

export const JOURNEY_SECTIONS: JourneySectionLabels = {
  background: "Starting point",
  shortlist: "University shortlist",
  timeline: "Preparation and timeline",
  application: "Applications and documents",
  funding: "Scholarships and funding",
  costs: "Costs and budgeting",
  arrival: "Visa housing and settling in",
  lessons: "Lessons and advice",
};

export const PRIMARY_NAV: readonly NavItem[] = [
  { label: "Explore", href: "/" },
  { label: "Programs", href: "/programs" },
  { label: "Scholarships", href: "/scholarships" },
  { label: "Mentors", href: "/mentors" },
  { label: "Community", href: "/community" },
  { label: "Resources", href: "/resources" },
];

export const HERO_SUBJECT_CHIPS = [
  "Technology",
  "Business",
  "Arts & design",
  "Social sciences",
] as const;

export const HERO_DIRECTIONS: readonly HeroDirection[] = [
  {
    id: "direction",
    title: "Find your direction",
    description: "Explore bachelor’s and master’s degrees.",
    href: "/programs",
    icon: "compass",
  },
  {
    id: "mentors",
    title: "Learn from someone like you",
    description: "Connect with students and mentors.",
    href: "/mentors",
    icon: "users",
  },
  {
    id: "resources",
    title: "Make your next move",
    description: "Get practical application resources.",
    href: "/resources",
    icon: "book",
  },
];

export const HOME_RESOURCE_CARDS: readonly ResourceFeatureCard[] = [
  {
    id: "guide",
    eyebrow: "START HERE",
    title: "Your application, step by step",
    description:
      "A practical checklist from your first shortlist to your final decision.",
    ctaLabel: "8-step guide",
    href: "/member/guide",
    illustration: "checklist",
  },
  {
    id: "funding",
    eyebrow: "FUNDING",
    title: "Find a way to fund your studies",
    description:
      "Explore official scholarship directories and funding opportunities.",
    ctaLabel: "Scholarship resources",
    href: "/scholarships",
    illustration: "globe",
  },
  {
    id: "toolkit",
    eyebrow: "APPLICATIONS",
    title: "Tell your story with confidence",
    description:
      "Plan your statement, gather references, and organise your documents.",
    ctaLabel: "Application toolkit",
    href: "/resources",
    illustration: "story",
  },
];

export const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    heading: "Discover",
    links: [
      { label: "Programme search", href: "/programs" },
      { label: "Your shortlist", href: "/saved" },
      { label: "Mentor directory", href: "/mentors" },
      { label: "Sign in", href: "/signin" },
    ],
  },
  {
    heading: "Membership",
    links: [
      { label: "Member access gate", href: "/membership" },
      { label: "How membership works", href: "/#how-it-works" },
      { label: "Start application", href: "/welcome" },
      { label: "About you", href: "/membership/application" },
      { label: "Application status", href: "/membership/status" },
      { label: "Archived and reapply", href: "/membership/archived" },
    ],
  },
  {
    heading: "Member spaces",
    links: [
      { label: "Resources", href: "/resources" },
      { label: "Scholarships", href: "/scholarships" },
      { label: "Community questions", href: "/community" },
      { label: "Private messages", href: "/member/messages" },
      { label: "Alumni Library", href: "/member/alumni" },
      { label: "Share your journey", href: "/member/journey-edit" },
      { label: "My contributions", href: "/member/my-journeys" },
      { label: "Alumni attachments", href: "/member/journey-files" },
      { label: "Compare journeys", href: "/member/compare" },
      { label: "Eight-step checklist", href: "/member/guide" },
    ],
  },
];

export const PLATFORM_PILLARS: readonly PlatformPillar[] = [
  {
    id: "discover",
    badge: "01 · Discover",
    title: "Explore degrees and mentors",
    description:
      "Browse overseas bachelor’s and master’s starting points and meet students or alumni who share practical experience.",
    highlights: [
      "Compare destinations across Europe, UK, Australia, and North America",
      "Save programmes to build your personal shortlist",
      "Read mentor backgrounds before starting a conversation",
    ],
    ctaLabel: "Find programmes",
    ctaHref: "/programs",
  },
  {
    id: "membership",
    badge: "02 · Membership",
    title: "Apply with clarity and save as you go",
    description:
      "Create a temporary account, complete your academic record and written questionnaire, and upload transcripts for review.",
    highlights: [
      "Requires a verified academic percentage of at least 75%",
      "Save drafts across academic details, interview, and documents",
      "Track review status and transparent feedback",
    ],
    ctaLabel: "Start your application",
    ctaHref: "/welcome",
    ctaAction: "welcome",
  },
  {
    id: "member-spaces",
    badge: "03 · Member spaces",
    title: "Unlock resources, funding, and alumni",
    description:
      "Approved permanent members unlock curated scholarships, an eight-step checklist, community Q&A, and the Alumni Library.",
    highlights: [
      "Official funding directories from DAAD, Chevening, Erasmus & MEXT",
      "Compare structured journeys across eight identical sections",
      "Ask questions and learn together in moderated threads",
    ],
    ctaLabel: "Explore member spaces",
    ctaHref: "/resources",
  },
];

/** Ordered membership application steps; each id matches a screen and route. */
export const APPLICATION_STEP_IDS: readonly ApplicationStepId[] = [
  "application",
  "academics",
  "interview",
  "documents",
  "submit",
];

/** Routes for application steps that have been built so far. */
export const APPLICATION_STEP_HREFS: Partial<Record<ApplicationStepId, string>> =
  {
    application: "/membership/application",
    academics: "/membership/academics",
    interview: "/membership/interview",
    documents: "/membership/documents",
    submit: "/membership/submit",
  };

/** Fictional reviewer feedback shown to the approved sample member. */
export const SAMPLE_REVIEW_FEEDBACK: ReviewFeedback = {
  reviewer: "Membership review team (sample)",
  decision: "Approved · Permanent member",
  summary:
    "Thank you for a clear and thoughtful application. Your academic evidence meets the 75% requirement and your written answers show a well-researched plan.",
  notes: [
    "Verified academic percentage confirmed against your official marksheet.",
    "Written questionnaire answers were specific and in your own words.",
    "Keep your document versions organised as you start university applications.",
  ],
};

/** Days that evidence from a rejected application is kept before deletion. */
export const EVIDENCE_RETENTION_DAYS = 30;

/** Fictional archived attempt used to demonstrate the reapply flow. */
export const SAMPLE_ARCHIVED_APPLICATION: ArchivedApplication = {
  id: "attempt-1",
  attempt: 1,
  decision: "Not approved this time",
  decidedDaysAgo: 12,
  reviewer: "Membership review team (sample)",
  summary:
    "Thank you for applying. Your written answers were thoughtful, but we could not verify an academic percentage of at least 75% from the evidence provided.",
  reasons: [
    "The verified academic percentage was 71%, below the 75% requirement.",
    "The marksheet did not include the institution’s official conversion basis.",
  ],
  revisions: [
    "Add your latest results if they have improved since your last attempt.",
    "Ask your institution for its equivalent percentage and conversion basis.",
    "Upload a new transcript or latest marksheet with your next application.",
  ],
  aboutYou: {
    name: "Amina Bhat",
    location: "Srinagar, Kashmir",
    phone: "",
    degree: "Master’s",
    subject: "Computer Science",
    countries: ["Germany", "Netherlands"],
  },
  evidence: [
    { name: "Semester marksheet (sample).pdf", kind: "Latest marksheet" },
    { name: "Degree transcript (sample).pdf", kind: "Transcript" },
  ],
};

export const DEGREE_OPTIONS = ["Bachelor’s", "Master’s"] as const;

export const CONSIDERED_COUNTRIES = [
  "Germany",
  "Netherlands",
  "United Kingdom",
  "Canada",
  "Finland",
  "Australia",
  "Japan",
  "Other",
] as const;

export const SUBJECT_SUGGESTIONS = [
  "Computer Science",
  "Engineering",
  "Arts and design",
  "Business and Commerce",
  "Environmental studies",
  "Public policy",
] as const;

export const SAMPLE_ACCOUNTS: readonly SampleAccount[] = [
  {
    id: "sample-applicant",
    name: "Amina Bhat",
    email: "amina.sample@keigap.org",
    location: "Srinagar, Kashmir",
    tier: "Temporary applicant",
    summary:
      "Drafting academic details and exploring Master’s programmes in Germany and the Netherlands.",
  },
  {
    id: "sample-member",
    name: "Tariq Lone",
    email: "tariq.sample@keigap.org",
    location: "Baramulla, Kashmir",
    tier: "Permanent member",
    summary:
      "Approved permanent member with access to Scholarships, Alumni Library, and Community Q&A.",
  },
  {
    id: "sample-admin",
    name: "Zoya Mir",
    email: "zoya.admin@keigap.org",
    location: "Srinagar, Kashmir",
    tier: "Administrator",
    summary:
      "Platform administrator reviewing student applications, alumni contributions, and volunteer mentors.",
  },
] as const;

export const COMMUNITY_TOPICS: readonly CommunityTopic[] = [
  "Shortlisting",
  "Applications",
  "Scholarships",
  "Student life",
];

export const SAMPLE_COMMUNITY_THREADS: readonly CommunityThread[] = [
  {
    id: "thread-1",
    title: "How early should I shortlist German Master’s modules before deadlines?",
    topic: "Shortlisting",
    country: "Germany",
    degree: "Master’s",
    author: "Sample applicant",
    body: "I am comparing computing programmes in Germany and trying to map module prerequisites alongside referee timelines. How many weeks ahead did you finalize your shortlist?",
    createdAt: "Sample thread",
    replies: [
      {
        id: "r1",
        author: "Zoya Mir",
        role: "Sample mentor · Munich",
        body: "Working backwards 10–12 weeks from the earliest official university deadline gave enough breathing room for transcripts, module matching, and referee reminders.",
        createdAt: "Sample reply",
      },
    ],
  },
  {
    id: "thread-2",
    title: "Managing separate scholarship deadlines alongside university offers",
    topic: "Scholarships",
    country: "United Kingdom",
    degree: "Master’s",
    author: "Tariq Lone",
    body: "Some funding portals close months before university admission decisions arrive. How do members keep scholarship essays and university statements organized without mixing requirements?",
    createdAt: "Sample thread",
    replies: [
      {
        id: "r2",
        author: "Sample alumnus",
        role: "Permanent member",
        body: "Keep one dedicated tracker row per funding body and check official award eligibility separately from programme eligibility.",
        createdAt: "Sample reply",
      },
    ],
  },
  {
    id: "thread-3",
    title: "Researching first-year housing and realistic setup budgets",
    topic: "Student life",
    country: "Netherlands",
    degree: "Bachelor’s",
    author: "Sample student",
    body: "Before accepting an offer, what official university housing resources helped you estimate upfront deposits and monthly costs accurately?",
    createdAt: "Sample thread",
    replies: [
      {
        id: "r3",
        author: "Sameer Khan",
        role: "Sample mentor · Twente",
        body: "Start with the university’s international student housing page early—waitlists often open months before arrival, and official fee calculators give realistic currency ranges.",
        createdAt: "Sample reply",
      },
    ],
  },
];

export function getScreenById(id: string): ScreenDefinition {
  const screen = SCREENS.find((item) => item.id === id);
  if (!screen) {
    throw new Error(`Unknown screen id: ${id}`);
  }
  return screen;
}

export function getScreensByGroup(group: ScreenGroup): ScreenDefinition[] {
  return SCREENS.filter((item) => item.group === group);
}

export function getProgramById(id: string): Program | undefined {
  return PROGRAMS.find((item) => item.id === id);
}

export function getRelatedPrograms(current: Program): Program[] {
  return PROGRAMS.filter((item) => item.id !== current.id);
}

export function getRelatedMentorsForProgram(program: Program): Mentor[] {
  const matched = MENTORS.filter(
    (mentor) =>
      mentor.country === program.country ||
      mentor.degree === program.degree ||
      mentor.subject.toLowerCase().includes(program.subject.toLowerCase())
  );
  return matched.length > 0 ? matched.slice(0, 3) : MENTORS.slice(0, 3);
}

export function getRelatedJourneysForProgram(program: Program): Journey[] {
  const matched = JOURNEYS.filter(
    (journey) =>
      journey.country === program.country ||
      journey.degree === program.degree ||
      journey.subject.toLowerCase().includes(program.subject.toLowerCase())
  );
  return matched.length > 0 ? matched.slice(0, 3) : JOURNEYS.slice(0, 3);
}

export function getMentorById(id: string): Mentor | undefined {
  return MENTORS.find((item) => item.id === id);
}

export function getRelatedMentors(current: Mentor): Mentor[] {
  return MENTORS.filter((item) => item.id !== current.id);
}

export function getRelatedProgramsForMentor(mentor: Mentor): Program[] {
  const matched = PROGRAMS.filter(
    (program) =>
      program.country === mentor.country ||
      program.degree === mentor.degree ||
      mentor.subject.toLowerCase().includes(program.subject.toLowerCase())
  );
  return matched.length > 0 ? matched.slice(0, 3) : PROGRAMS.slice(0, 3);
}

export function getRelatedJourneysForMentor(mentor: Mentor): Journey[] {
  const matched = JOURNEYS.filter(
    (journey) =>
      journey.country === mentor.country ||
      journey.university === mentor.university ||
      journey.subject.toLowerCase() === mentor.subject.toLowerCase()
  );
  return matched.length > 0 ? matched.slice(0, 2) : JOURNEYS.slice(0, 2);
}

export function getJourneyById(id: string): Journey | undefined {
  return JOURNEYS.find((item) => item.id === id);
}

export function getRelatedJourneys(current: Journey): Journey[] {
  return JOURNEYS.filter((item) => item.id !== current.id);
}

export const ADMIN_SAMPLE_APPLICATIONS: readonly AdminApplicationItem[] = [
  {
    id: "app-amina",
    name: "Amina Bhat",
    location: "Srinagar, Kashmir",
    email: "amina.sample@keigap.org",
    submittedLabel: "Submitted 2 days ago",
    degree: "Master’s",
    subject: "Computer Science",
    countries: ["Germany", "Netherlands"],
    qualification: "B.Tech Computer Science & Engineering",
    institution: "NIT Srinagar",
    score: "8.4 / 10 CGPA",
    scale: "10-point CGPA",
    equivalentPercent: 79,
    conversionBasis: "Official university CGPA-to-percentage certificate (CGPA × 10 − 5)",
    answers: [
      {
        prompt: "Why are you considering these programmes and countries?",
        answer:
          "I want to specialize in distributed systems and applied machine learning in programmes with low tuition fees and strong research labs in Germany and the Netherlands.",
      },
      {
        prompt: "What are your next preparation milestones over the coming 6 months?",
        answer:
          "Complete IELTS preparation, finalize two faculty reference letters, and verify APS documentation ahead of winter intake deadlines.",
      },
    ],
    documents: [
      { name: "Official consolidated marksheet (Semesters 1–7)", verified: true },
      { name: "Official CGPA conversion certificate", verified: true },
    ],
    status: "pending",
    reviewerNote: "",
  },
  {
    id: "app-farhan",
    name: "Farhan Wani",
    location: "Anantnag, Kashmir",
    email: "farhan.wani@example.com",
    submittedLabel: "Submitted 4 days ago",
    degree: "Bachelor’s",
    subject: "Environmental Studies",
    countries: ["Canada", "United Kingdom"],
    qualification: "Higher Secondary (Class 12)",
    institution: "JKBOSE · Boys Higher Secondary Anantnag",
    score: "415 / 500",
    scale: "Percentage",
    equivalentPercent: 83,
    conversionBasis: "Direct marksheet percentage from JKBOSE final transcript",
    answers: [
      {
        prompt: "Why are you considering these programmes and countries?",
        answer:
          "Growing up near Lidder Valley sparked my interest in watershed conservation and sustainable urban planning.",
      },
      {
        prompt: "What are your next preparation milestones over the coming 6 months?",
        answer:
          "Shortlist three undergraduate options with need-based entrance awards and prepare my personal statement.",
      },
    ],
    documents: [
      { name: "Class 12 Provisional Marksheet", verified: true },
      { name: "Academic Transcript Summary", verified: false },
    ],
    status: "pending",
    reviewerNote: "",
  },
  {
    id: "app-sana",
    name: "Sana Qureshi",
    location: "Sopore, Kashmir",
    email: "sana.qureshi@example.com",
    submittedLabel: "Reviewed last week",
    degree: "Master’s",
    subject: "Public Policy",
    countries: ["United Kingdom", "Australia"],
    qualification: "B.A. Honours Economics",
    institution: "University of Kashmir",
    score: "76.5%",
    scale: "Percentage",
    equivalentPercent: 77,
    conversionBasis: "Final degree percentage recorded on official university transcript",
    answers: [
      {
        prompt: "Why are you considering these programmes and countries?",
        answer:
          "I aim to pair empirical development economics with public policy fellowships such as Chevening.",
      },
      {
        prompt: "What are your next preparation milestones over the coming 6 months?",
        answer:
          "Draft scholarship essays and connect with alumni who navigated UK policy degrees.",
      },
    ],
    documents: [
      { name: "Final B.A. Honours Transcript", verified: true },
      { name: "Degree Completion Certificate", verified: true },
    ],
    status: "approved",
    reviewerNote:
      "Academic eligibility verified above 75% and written answers show clear preparation.",
  },
  {
    id: "app-imran",
    name: "Imran Dar",
    location: "Budgam, Kashmir",
    email: "imran.dar@example.com",
    submittedLabel: "Reviewed 2 weeks ago",
    degree: "Master’s",
    subject: "Design",
    countries: ["Finland", "Netherlands"],
    qualification: "B.Des Industrial Design",
    institution: "Sample Design Institute",
    score: "7.3 / 10 CGPA",
    scale: "10-point CGPA",
    equivalentPercent: 73,
    conversionBasis: "No official conversion letter attached; calculated estimate only",
    answers: [
      {
        prompt: "Why are you considering these programmes and countries?",
        answer:
          "I am exploring Nordic human-centred design programmes with studio-led research.",
      },
      {
        prompt: "What are your next preparation milestones over the coming 6 months?",
        answer:
          "Obtain official CGPA conversion letter and expand portfolio case studies.",
      },
    ],
    documents: [{ name: "Provisional Semester Marksheet", verified: false }],
    status: "revision",
    reviewerNote:
      "Please attach an official conversion certificate confirming an equivalent of 75% or above.",
  },
];

export const ADMIN_SAMPLE_ALUMNI_SUBMISSIONS: readonly AdminAlumniSubmission[] = [
  {
    id: "alum-sub-1",
    title: "From Srinagar to Munich: Navigating APS and tuition-free modules",
    author: "Bilal Ahmad",
    country: "Germany",
    university: "Technical University of Munich",
    degree: "Master’s",
    subject: "Data Engineering",
    submittedLabel: "Submitted yesterday",
    summary:
      "Detailed timeline covering APS verification, blocked account budgeting, and how to compare course module handbooks.",
    checks: {
      useful: true,
      redacted: true,
      permission: true,
    },
    status: "pending",
    reviewerNote: "",
  },
  {
    id: "alum-sub-2",
    title: "Preparing an undergraduate environmental science portfolio for Canada",
    author: "Nadia Shah",
    country: "Canada",
    university: "University of British Columbia",
    degree: "Bachelor’s",
    subject: "Environmental Studies",
    submittedLabel: "Submitted 3 days ago",
    summary:
      "Includes school reference checklist, housing deposit timeline, and redacted personal statement outline.",
    checks: {
      useful: true,
      redacted: false,
      permission: true,
    },
    status: "pending",
    reviewerNote: "",
  },
  {
    id: "alum-sub-3",
    title: "Structuring scholarship applications alongside Master’s deadlines",
    author: "Tariq Lone",
    country: "United Kingdom",
    university: "University of Edinburgh",
    degree: "Master’s",
    subject: "Computer Science",
    submittedLabel: "Published last month",
    summary:
      "Covers separating programme admissions from Chevening and Commonwealth award calendars.",
    checks: {
      useful: true,
      redacted: true,
      permission: true,
    },
    status: "approved",
    reviewerNote: "Verified all 8 sections and confirmed private details were redacted.",
  },
];

export const ADMIN_SAMPLE_MENTOR_SUBMISSIONS: readonly AdminMentorSubmission[] = [
  {
    id: "mentor-sub-1",
    name: "Hina Mir",
    country: "Germany",
    university: "RWTH Aachen University",
    degree: "Master’s",
    subject: "Mechanical Engineering",
    bio: "Final-year M.Sc. student happy to guide Kashmiri engineers on German university portals, APS preparation, and living on a student budget.",
    submittedLabel: "Submitted 1 day ago",
    status: "pending",
    reviewerNote: "",
  },
  {
    id: "mentor-sub-2",
    name: "Danish Reshi",
    country: "United Kingdom",
    university: "University of Manchester",
    degree: "Master’s",
    subject: "Business Analytics",
    bio: "Completed my Master’s in 2024 and can help applicants evaluate UK scholarship essays and shortlist target programmes realistically.",
    submittedLabel: "Submitted 5 days ago",
    status: "pending",
    reviewerNote: "",
  },
  {
    id: "mentor-sub-3",
    name: "Qazi Zaid",
    country: "Australia",
    university: "University of Melbourne",
    degree: "Master’s",
    subject: "Commerce",
    bio: "Ready to connect with the keigap community.",
    submittedLabel: "Approved 2 weeks ago",
    status: "approved",
    reviewerNote: "Verified mentor introduction and university cohort profile.",
  },
];

export const ADMIN_INITIAL_ACCESS_LIST: readonly AdminAccessMember[] = [
  {
    id: "admin-owner-1",
    name: "Zoya Mir",
    email: "zoya.admin@keigap.org",
    role: "Owner",
    addedLabel: "Platform owner",
  },
  {
    id: "admin-rev-1",
    name: "Mehak Jan",
    email: "mehak.review@keigap.org",
    role: "Reviewer",
    addedLabel: "Added 3 months ago",
  },
  {
    id: "admin-mod-1",
    name: "Umar Farooq",
    email: "umar.community@keigap.org",
    role: "Moderator",
    addedLabel: "Added 1 month ago",
  },
];

export function getAdminApplicationById(
  id: string
): AdminApplicationItem | undefined {
  return ADMIN_SAMPLE_APPLICATIONS.find((item) => item.id === id);
}
