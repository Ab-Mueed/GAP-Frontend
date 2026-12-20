export type ScreenGroup =
  | "Studio"
  | "Discover"
  | "Membership"
  | "Member spaces"
  | "Administration"
  | "Planned";

export interface ScreenDefinition {
  id: string;
  name: string;
  group: ScreenGroup;
  title: string;
  description: string;
  cta: string;
}

export type DegreeLevel = "Bachelor’s" | "Master’s";

export type MonogramTone = "rose" | "slate" | "amber" | "sage";

export interface Program {
  id: string;
  name: string;
  university: string;
  city?: string;
  country: string;
  degree: DegreeLevel;
  subject: string;
  url: string;
  monogram?: string;
  monogramTone?: MonogramTone;
}

export interface HeroDirection {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: "compass" | "users" | "book";
}

export interface ResourceFeatureCard {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  illustration: "checklist" | "globe" | "story";
}

export type MentorRole = "Volunteer mentor" | "Member";

export interface Mentor {
  id: string;
  name: string;
  country: string;
  university: string;
  degree: DegreeLevel;
  subject: string;
  role?: MentorRole;
  bio: string;
  capacity: number;
  max: number;
}

export interface Scholarship {
  name: string;
  country: string;
  description: string;
  url: string;
}

export type JourneySectionKey =
  | "background"
  | "shortlist"
  | "timeline"
  | "application"
  | "funding"
  | "costs"
  | "arrival"
  | "lessons";

export interface Journey {
  id: string;
  title: string;
  author: string;
  country: string;
  university: string;
  degree: DegreeLevel;
  subject: string;
  intake: string;
  background: string;
  shortlist: string;
  timeline: string;
  application: string;
  funding: string;
  costs: string;
  arrival: string;
  lessons: string;
}

export type JourneySectionLabels = Record<JourneySectionKey, string>;

export type FieldLabels = Record<
  | "name"
  | "location"
  | "phone"
  | "degree"
  | "subject"
  | "countries"
  | "qualification"
  | "institution"
  | "score"
  | "scale"
  | "graduation"
  | "equivalent"
  | "basis"
  | "bio"
  | "university"
  | "country",
  string
>;

export interface NavItem {
  label: string;
  href: string;
}

export interface FooterColumn {
  heading: string;
  links: NavItem[];
}

export interface PlatformPillar {
  id: string;
  badge: string;
  title: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
  ctaAction?: "welcome";
}

export interface WelcomeDraft {
  name: string;
  location: string;
  degree: DegreeLevel;
  subject: string;
  countries: string[];
  updatedAt: string;
}

export type MembershipTier =
  | "Temporary applicant"
  | "Permanent member"
  | "Administrator";

export interface SampleAccount {
  id: string;
  name: string;
  email: string;
  location: string;
  tier: MembershipTier;
  summary: string;
}

export type CommunityTopic =
  | "Shortlisting"
  | "Applications"
  | "Scholarships"
  | "Student life";

export interface CommunityReply {
  id: string;
  author: string;
  role: string;
  body: string;
  createdAt: string;
}

export interface CommunityThread {
  id: string;
  title: string;
  topic: CommunityTopic;
  country: string;
  degree: DegreeLevel;
  author: string;
  body: string;
  createdAt: string;
  replies: CommunityReply[];
}

export interface DirectMessage {
  id: string;
  sender: "member" | "mentor";
  authorName: string;
  body: string;
  timestamp: string;
}

export interface MentorConversation {
  mentorId: string;
  messages: DirectMessage[];
}

export type ApplicationStepId =
  | "application"
  | "academics"
  | "interview"
  | "documents"
  | "submit";

export interface AboutYouDetails {
  name: string;
  location: string;
  phone: string;
  degree: DegreeLevel;
  subject: string;
  countries: string[];
}

export interface AcademicDetails {
  qualification: string;
  institution: string;
  score: string;
  scale: string;
  graduation: string;
  equivalentPercent: string;
  conversionBasis: string;
  graduated: boolean;
}

export interface WrittenInterviewDetails {
  motivation: string;
  shortlistApproach: string;
  timelinePlan: string;
}

export interface ApplicationDocumentItem {
  id: string;
  kind: string;
  required: boolean;
  fileName: string;
  sizeLabel: string;
  uploadedAt: string;
}

export interface ApplicationDraft {
  aboutYou: AboutYouDetails | null;
  academics?: AcademicDetails | null;
  interview?: WrittenInterviewDetails | null;
  documents?: ApplicationDocumentItem[] | null;
  declarationAccepted?: boolean;
  submittedAt?: string;
  completedSteps: ApplicationStepId[];
  updatedAt: string;
}

export type ApplicationReviewState =
  | "not-started"
  | "draft"
  | "under-review"
  | "approved";

export interface ReviewFeedback {
  reviewer: string;
  decision: string;
  summary: string;
  notes: string[];
}

export interface ArchivedEvidence {
  name: string;
  kind: string;
}

export interface ArchivedApplication {
  id: string;
  attempt: number;
  decision: string;
  /** Sample only: how long ago the decision was made, so dates stay current. */
  decidedDaysAgo: number;
  reviewer: string;
  summary: string;
  reasons: string[];
  revisions: string[];
  aboutYou: AboutYouDetails;
  evidence: ArchivedEvidence[];
}

export type AdminApplicationStatus = "pending" | "approved" | "revision";

export interface AdminApplicationItem {
  id: string;
  name: string;
  location: string;
  email: string;
  submittedLabel: string;
  degree: DegreeLevel;
  subject: string;
  countries: string[];
  qualification: string;
  institution: string;
  score: string;
  scale: string;
  equivalentPercent: number;
  conversionBasis: string;
  answers: { prompt: string; answer: string }[];
  documents: { name: string; verified: boolean }[];
  status: AdminApplicationStatus;
  reviewerNote: string;
}

export type AdminAlumniStatus = "pending" | "approved" | "edits";

export interface AdminAlumniSubmission {
  id: string;
  title: string;
  author: string;
  country: string;
  university: string;
  degree: DegreeLevel;
  subject: string;
  submittedLabel: string;
  summary: string;
  checks: {
    useful: boolean;
    redacted: boolean;
    permission: boolean;
  };
  status: AdminAlumniStatus;
  reviewerNote: string;
}

export type AdminMentorStatus = "pending" | "approved" | "declined";

export interface AdminMentorSubmission {
  id: string;
  name: string;
  country: string;
  university: string;
  degree: DegreeLevel;
  subject: string;
  bio: string;
  submittedLabel: string;
  status: AdminMentorStatus;
  reviewerNote: string;
}

export type AdminRole = "Owner" | "Reviewer" | "Moderator";

export interface AdminAccessMember {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  addedLabel: string;
}
