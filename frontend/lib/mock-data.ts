import type {
  ClientProfile,
  Conversation,
  FreelancerProfile,
  Job,
  KycRecord,
  MarketplaceState,
  Match,
  Notification,
  Report,
  Review,
  Session,
  User,
  WorkRequest,
} from "@/lib/types";

const imageUrls = {
  arjun: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=85",
  meera: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=85",
  kabir: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85",
  sana: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=900&q=85",
};

const now = new Date("2026-07-26T09:00:00.000Z");
const iso = (hoursAgo: number) => new Date(now.getTime() - hoursAgo * 3600000).toISOString();

const users: User[] = [
  { id: "user-client-1", name: "Aanya Mehta", email: "aanya@kaamsetu.demo", phone: "+919876543210", role: "client", location: "Bengaluru, Karnataka", status: "active", createdAt: iso(240) },
  { id: "user-freelancer-1", name: "Arjun Rao", email: "arjun@kaamsetu.demo", phone: "+919876543211", role: "freelancer", location: "Pune, Maharashtra", status: "active", createdAt: iso(360) },
  { id: "user-freelancer-2", name: "Meera Iyer", email: "meera@kaamsetu.demo", phone: "+919876543212", role: "freelancer", location: "Chennai, Tamil Nadu", status: "active", createdAt: iso(420) },
  { id: "user-freelancer-3", name: "Kabir Singh", email: "kabir@kaamsetu.demo", phone: "+919876543213", role: "freelancer", location: "Jaipur, Rajasthan", status: "active", createdAt: iso(510) },
  { id: "user-freelancer-4", name: "Sana Khan", email: "sana@kaamsetu.demo", phone: "+919876543214", role: "freelancer", location: "Mumbai, Maharashtra", status: "active", createdAt: iso(630) },
  { id: "user-admin-1", name: "KaamSetu Admin", email: "admin@kaamsetu.demo", phone: "+919876543215", role: "admin", location: "India", status: "active", createdAt: iso(1000) },
];

const kycRecords: KycRecord[] = [
  { id: "kyc-client-1", userId: "user-client-1", legalName: "Aanya Mehta", address: "Indiranagar, Bengaluru, Karnataka", documentType: "Aadhaar", documentNumber: "XXXX XXXX 1842", proof: { id: "asset-kyc-client-1", kind: "kyc-proof", fileName: "aanya-address-proof.pdf", fileType: "application/pdf", fileSize: 322000, uploadedAt: iso(30), status: "uploaded" }, status: "approved", submittedAt: iso(24), reviewedAt: iso(20), isLocked: true },
  { id: "kyc-freelancer-1", userId: "user-freelancer-1", legalName: "Arjun Rao", address: "Kothrud, Pune, Maharashtra", documentType: "PAN", documentNumber: "XXXXX4321X", proof: { id: "asset-kyc-freelancer-1", kind: "kyc-proof", fileName: "arjun-pan-card.jpg", fileType: "image/jpeg", fileSize: 480000, uploadedAt: iso(80), status: "uploaded" }, status: "approved", submittedAt: iso(72), reviewedAt: iso(68), isLocked: true },
  { id: "kyc-freelancer-2", userId: "user-freelancer-2", legalName: "Meera Iyer", address: "Adyar, Chennai, Tamil Nadu", documentType: "Aadhaar", documentNumber: "XXXX XXXX 5028", proof: { id: "asset-kyc-freelancer-2", kind: "kyc-proof", fileName: "meera-proof.png", fileType: "image/png", fileSize: 512000, uploadedAt: iso(12), status: "uploaded" }, status: "submitted", submittedAt: iso(10), isLocked: false },
  { id: "kyc-freelancer-3", userId: "user-freelancer-3", legalName: "Kabir Singh", address: "Vaishali Nagar, Jaipur, Rajasthan", documentType: "Driving Licence", documentNumber: "RJ14-XXXX-7721", proof: { id: "asset-kyc-freelancer-3", kind: "kyc-proof", fileName: "kabir-license.pdf", fileType: "application/pdf", fileSize: 720000, uploadedAt: iso(46), status: "uploaded" }, status: "rejected", reviewerNote: "The address does not match the submitted proof. Please upload a current proof.", submittedAt: iso(40), reviewedAt: iso(34), isLocked: false },
  { id: "kyc-freelancer-4", userId: "user-freelancer-4", legalName: "Sana Khan", address: "Bandra West, Mumbai, Maharashtra", documentType: "Passport", documentNumber: "PXXXXXX67", proof: { id: "asset-kyc-freelancer-4", kind: "kyc-proof", fileName: "sana-passport.pdf", fileType: "application/pdf", fileSize: 820000, uploadedAt: iso(140), status: "uploaded" }, status: "approved", submittedAt: iso(128), reviewedAt: iso(124), isLocked: true },
];

const clientProfiles: ClientProfile[] = [
  { id: "client-profile-1", userId: "user-client-1", businessType: "business", businessName: "Mango & Metric", productOrService: "Consumer research and brand strategy", website: "https://mango-metric.demo", kycId: "kyc-client-1" },
];

const freelancers: FreelancerProfile[] = [
  { id: "freelancer-profile-1", userId: "user-freelancer-1", name: "Arjun Rao", location: "Pune, Maharashtra", bio: "Brand designer helping growing Indian businesses turn complex ideas into clear, confident identities.", skill: "Brand identity", rating: 4.9, reviewCount: 28, startingPrice: 18000, serviceArea: "Remote across India", availability: "available", portfolioLinks: ["https://arjunrao.design", "https://behance.net/arjunrao"], pastWorkLinks: ["https://arjunrao.design/work/milaan"], socialLinks: ["https://linkedin.com/in/arjunrao"], portfolioImage: imageUrls.arjun, portfolioImageAlt: "Arjun Rao, an Indian designer, working in a sunlit studio; photo by Unsplash contributor", kycId: "kyc-freelancer-1", onboardingStatus: "approved", testSubmission: { id: "asset-test-1", kind: "test-video", fileName: "arjun-brand-walkthrough.mp4", fileType: "video/mp4", fileSize: 42000000, uploadedAt: iso(60), status: "uploaded" }, isPublic: true, savedBy: ["user-client-1"] },
  { id: "freelancer-profile-2", userId: "user-freelancer-2", name: "Meera Iyer", location: "Chennai, Tamil Nadu", bio: "Product photographer and visual storyteller for food, craft, and everyday brands.", skill: "Product photography", rating: 4.8, reviewCount: 19, startingPrice: 12500, serviceArea: "Chennai + remote", availability: "available", portfolioLinks: ["https://meeraiyer.photo"], pastWorkLinks: ["https://meeraiyer.photo/work/kaapi"], socialLinks: ["https://instagram.com/meeraiyer.photo"], portfolioImage: imageUrls.meera, portfolioImageAlt: "Meera Iyer collaborating around a table; photo by Unsplash contributor", kycId: "kyc-freelancer-2", onboardingStatus: "submitted", testSubmission: { id: "asset-sample-2", kind: "sample-work", fileName: "meera-food-series.pdf", fileType: "application/pdf", fileSize: 3200000, uploadedAt: iso(8), status: "uploaded" }, isPublic: false, savedBy: [] },
  { id: "freelancer-profile-3", userId: "user-freelancer-3", name: "Kabir Singh", location: "Jaipur, Rajasthan", bio: "Copywriter for thoughtful product launches, founder stories, and content that sounds like a real person.", skill: "Brand copywriting", rating: 4.7, reviewCount: 14, startingPrice: 8500, serviceArea: "Remote across India", availability: "busy", portfolioLinks: ["https://kabirsingh.work"], pastWorkLinks: ["https://kabirsingh.work/case-studies"], socialLinks: ["https://linkedin.com/in/kabirsingh"], portfolioImage: imageUrls.kabir, portfolioImageAlt: "Kabir Singh, an Indian professional, smiling at the camera; photo by Unsplash contributor", kycId: "kyc-freelancer-3", onboardingStatus: "in_progress", testSubmission: null, isPublic: false, savedBy: [] },
  { id: "freelancer-profile-4", userId: "user-freelancer-4", name: "Sana Khan", location: "Mumbai, Maharashtra", bio: "Research-led social strategist for founders who want a clear voice and a consistent presence.", skill: "Social strategy", rating: 4.9, reviewCount: 41, startingPrice: 15000, serviceArea: "Mumbai + remote", availability: "available", portfolioLinks: ["https://sanakhan.social"], pastWorkLinks: ["https://sanakhan.social/work"], socialLinks: ["https://instagram.com/sanakhan.social"], portfolioImage: imageUrls.sana, portfolioImageAlt: "Sana Khan, an Indian professional, smiling at the camera; photo by Unsplash contributor", kycId: "kyc-freelancer-4", onboardingStatus: "approved", testSubmission: { id: "asset-sample-4", kind: "sample-work", fileName: "sana-launch-plan.pdf", fileType: "application/pdf", fileSize: 1900000, uploadedAt: iso(110), status: "uploaded" }, isPublic: true, savedBy: ["user-client-1"] },
];

const requests: WorkRequest[] = [
  { id: "request-1", clientId: "user-client-1", title: "Launch story for a new millet snack", description: "We need a warm, clear launch story and a small content system for a new millet snack brand entering Bengaluru and Hyderabad.", budget: 28000, deadline: "2026-08-12", category: "Brand strategy", status: "open", suggestionsPaused: false, createdAt: iso(5) },
  { id: "request-2", clientId: "user-client-1", title: "Product photos for a festive collection", description: "Six hero product images and a handful of detail frames for a handcrafted festive collection. Natural, tactile, and not overly styled.", budget: 16000, deadline: "2026-08-05", category: "Photography", status: "open", suggestionsPaused: false, createdAt: iso(22) },
  { id: "request-3", clientId: "user-client-1", title: "Rewrite our services page", description: "Make our B2B services page easier to understand without flattening the expertise behind it. We have a rough draft and customer notes.", budget: 12000, deadline: "2026-07-30", category: "Copywriting", status: "paused", suggestionsPaused: true, createdAt: iso(52) },
];

const matches: Match[] = [
  { id: "match-1", requestId: "request-1", freelancerId: "freelancer-profile-1", status: "selected", source: "system", createdAt: iso(4) },
  { id: "match-2", requestId: "request-1", freelancerId: "freelancer-profile-4", status: "suggested", source: "system", createdAt: iso(4) },
  { id: "match-3", requestId: "request-2", freelancerId: "freelancer-profile-2", status: "interested", source: "interest", createdAt: iso(2) },
  { id: "match-4", requestId: "request-3", freelancerId: "freelancer-profile-3", status: "rejected", source: "admin", createdAt: iso(18) },
];

const jobs: Job[] = [
  { id: "job-1", requestId: "request-1", clientId: "user-client-1", freelancerId: "user-freelancer-1", status: "accepted", agreedBudget: 28000, updatedAt: iso(2) },
  { id: "job-2", requestId: "request-2", clientId: "user-client-1", freelancerId: "user-freelancer-2", status: "submitted", agreedBudget: 16000, updatedAt: iso(1), submissionNote: "The first edit pass is ready for review. I kept the shadows soft and the materials tactile." },
];

const conversations: Conversation[] = [
  { id: "conversation-1", requestId: "request-1", kind: "job", participantIds: ["user-client-1", "user-freelancer-1"], title: "Millet snack launch story", messages: [
    { id: "message-1", senderId: "user-client-1", body: "The story direction feels right. Can we make the founder note a little more personal?", createdAt: iso(3), readBy: ["user-client-1", "user-freelancer-1"] },
    { id: "message-2", senderId: "user-freelancer-1", body: "Absolutely. I’ll bring the customer ritual forward and share a revised outline this afternoon.", createdAt: iso(2.5), readBy: ["user-client-1", "user-freelancer-1"] },
  ] },
  { id: "conversation-2", kind: "inquiry", participantIds: ["user-client-1", "user-freelancer-4"], title: "Aanya × Sana", messages: [
    { id: "message-3", senderId: "user-client-1", body: "Hi Sana, I liked the launch work in your portfolio. Are you open to a short discovery call next week?", createdAt: iso(8), readBy: ["user-client-1"] },
  ] },
];

const reviews: Review[] = [
  { id: "review-1", jobId: "job-old-1", clientId: "user-client-1", freelancerId: "user-freelancer-4", rating: 5, body: "Sana found the thread in our work quickly and made the launch feel like us, only clearer.", createdAt: iso(170) },
  { id: "review-2", jobId: "job-old-2", clientId: "user-client-1", freelancerId: "user-freelancer-1", rating: 5, body: "Thoughtful, responsive, and very good at explaining the decisions behind the work.", createdAt: iso(220) },
];

const notifications: Notification[] = [
  { id: "notification-1", userId: "user-client-1", kind: "info", title: "Meera expressed interest", body: "A new match is waiting on your product photography request.", read: false, createdAt: iso(2) },
  { id: "notification-2", userId: "user-client-1", kind: "success", title: "Arjun accepted the project", body: "Your launch story project is now ready for work.", read: true, createdAt: iso(3) },
  { id: "notification-3", userId: "user-admin-1", kind: "warning", title: "2 KYC reviews need attention", body: "Meera Iyer and Kabir Singh have records waiting for a decision.", read: false, createdAt: iso(1) },
  { id: "notification-4", userId: "user-freelancer-1", kind: "info", title: "A new request fits your profile", body: "A launch story request in Brand strategy is available to review.", read: false, createdAt: iso(4) },
];

const reports: Report[] = [
  { id: "report-1", reporterId: "user-client-1", subjectId: "user-freelancer-3", subjectType: "user", reason: "Proof address appears inconsistent with the profile location.", status: "open", createdAt: iso(34) },
  { id: "report-2", reporterId: "user-freelancer-1", subjectId: "request-3", subjectType: "request", reason: "Request has been paused but is still visible in an old message.", status: "investigating", createdAt: iso(18) },
];

const initialState: MarketplaceState = {
  users,
  kycRecords,
  clientProfiles,
  freelancers,
  requests,
  matches,
  jobs,
  conversations,
  reviews,
  notifications,
  reports,
  settings: { categories: ["Brand strategy", "Photography", "Copywriting", "Design", "Video", "Marketing"], defaultCurrency: "INR", demoNotice: "This prototype uses fictional profiles, documents, and local browser data." },
};

export function createInitialState(): MarketplaceState {
  return JSON.parse(JSON.stringify(initialState)) as MarketplaceState;
}

export const DEMO_SESSIONS: Record<"client" | "freelancer" | "admin", Session> = {
  client: { userId: "user-client-1", role: "client", phoneVerified: true, onboardingComplete: true },
  freelancer: { userId: "user-freelancer-1", role: "freelancer", phoneVerified: true, onboardingComplete: true },
  admin: { userId: "user-admin-1", role: "admin", phoneVerified: true, onboardingComplete: true },
};
