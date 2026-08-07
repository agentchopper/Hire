export type Role = "client" | "freelancer" | "admin";
export type OnboardingStatus = "not_started" | "in_progress" | "submitted" | "approved";
export type KycStatus = "not_started" | "draft" | "submitted" | "approved" | "rejected";
export type JobStatus =
  | "posted"
  | "interested"
  | "matched"
  | "accepted"
  | "in_progress"
  | "submitted"
  | "disputed"
  | "completed";
export type MatchStatus = "suggested" | "interested" | "selected" | "accepted" | "rejected";
export type NotificationKind = "info" | "success" | "warning" | "error";
export type UserStatus = "active" | "inactive" | "blocked";
export type RequestStatus = "open" | "paused" | "closed";
export type ReportStatus = "open" | "investigating" | "resolved";
export type BusinessType = "personal" | "business";
export type ConversationKind = "inquiry" | "job";
export type AssetKind = "kyc-proof" | "test-video" | "sample-work";

export interface Session {
  userId: string;
  role: Role;
  phoneVerified: boolean;
  onboardingComplete: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: Role;
  location: string;
  status: UserStatus;
  createdAt: string;
}

export interface UploadedAsset {
  id: string;
  kind: AssetKind;
  fileName: string;
  fileType: string;
  fileSize: number;
  uploadedAt: string;
  status: "uploaded" | "rejected";
}

export interface KycRecord {
  id: string;
  userId: string;
  legalName: string;
  address: string;
  documentType: string;
  documentNumber: string;
  proof: UploadedAsset | null;
  status: KycStatus;
  reviewerNote?: string;
  submittedAt?: string;
  reviewedAt?: string;
  isLocked: boolean;
}

export interface ClientProfile {
  id: string;
  userId: string;
  businessType: BusinessType;
  businessName?: string;
  productOrService?: string;
  website?: string;
  kycId: string;
}

export interface FreelancerProfile {
  id: string;
  userId: string;
  name: string;
  location: string;
  bio: string;
  skill: string;
  rating: number;
  reviewCount: number;
  startingPrice: number;
  serviceArea: string;
  availability: "available" | "busy" | "away";
  portfolioLinks: string[];
  pastWorkLinks: string[];
  socialLinks: string[];
  portfolioImage: string;
  portfolioImageAlt: string;
  kycId: string;
  onboardingStatus: OnboardingStatus;
  testSubmission: UploadedAsset | null;
  isPublic: boolean;
  savedBy: string[];
}

export interface WorkRequest {
  id: string;
  clientId: string;
  title: string;
  description: string;
  budget: number;
  deadline: string;
  category: string;
  status: RequestStatus;
  suggestionsPaused: boolean;
  createdAt: string;
}

export interface Match {
  id: string;
  requestId: string;
  freelancerId: string;
  status: MatchStatus;
  source: "system" | "admin" | "interest";
  createdAt: string;
}

export interface Job {
  id: string;
  requestId: string;
  clientId: string;
  freelancerId: string;
  status: JobStatus;
  agreedBudget: number;
  updatedAt: string;
  submissionNote?: string;
}

export interface Message {
  id: string;
  senderId: string;
  body: string;
  createdAt: string;
  readBy: string[];
}

export interface Conversation {
  id: string;
  requestId?: string;
  kind: ConversationKind;
  participantIds: string[];
  title: string;
  messages: Message[];
}

export interface Review {
  id: string;
  jobId: string;
  clientId: string;
  freelancerId: string;
  rating: number;
  body: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  kind: NotificationKind;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
}

export interface Report {
  id: string;
  reporterId: string;
  subjectId: string;
  subjectType: "user" | "request" | "job";
  reason: string;
  status: ReportStatus;
  createdAt: string;
}

export interface MarketplaceSettings {
  categories: string[];
  defaultCurrency: "INR";
  demoNotice: string;
}

export interface MarketplaceState {
  users: User[];
  kycRecords: KycRecord[];
  clientProfiles: ClientProfile[];
  freelancers: FreelancerProfile[];
  requests: WorkRequest[];
  matches: Match[];
  jobs: Job[];
  conversations: Conversation[];
  reviews: Review[];
  notifications: Notification[];
  reports: Report[];
  settings: MarketplaceSettings;
}
