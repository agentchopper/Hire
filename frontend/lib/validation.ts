import { z } from "zod";

const indianPhone = /^\+?91?[6-9]\d{9}$/;

export const registrationSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name"),
  email: z.string().trim().email("Enter a valid email"),
  phone: z.string().trim().regex(indianPhone, "Enter a valid Indian mobile number"),
  password: z.string().min(8, "Use at least 8 characters"),
  role: z.enum(["client", "freelancer"]),
});

export const otpSchema = z.object({
  otp: z.string().regex(/^\d{6}$/, "Enter the 6-digit code"),
});

export const clientProfileSchema = z.object({
  businessType: z.enum(["personal", "business"]),
  businessName: z.string().trim().optional(),
  productOrService: z.string().trim().optional(),
  website: z.string().trim().url("Enter a valid URL").or(z.literal("")),
});

export const freelancerProfileSchema = z.object({
  name: z.string().trim().min(2, "Enter a profile name"),
  location: z.string().trim().min(2, "Add your city or region"),
  bio: z.string().trim().min(30, "Tell clients a little more about your work"),
  portfolioLinks: z.array(z.string().url("Use a valid URL")).min(1, "Add at least one portfolio link"),
  pastWorkLinks: z.array(z.string().url("Use a valid URL")).min(1, "Add at least one past-work link"),
});

export const kycSchema = z.object({
  legalName: z.string().trim().min(2, "Enter the name on your proof"),
  address: z.string().trim().min(10, "Enter the full address"),
  documentType: z.string().trim().min(2, "Choose a proof type"),
  documentNumber: z.string().trim().min(4, "Enter the document number"),
});

export const workRequestSchema = z.object({
  title: z.string().trim().min(5, "Add a clear work title"),
  description: z.string().trim().min(30, "Describe the outcome you need"),
  budget: z.coerce.number().int().positive("Enter a budget greater than zero"),
  deadline: z.string().min(1, "Choose a deadline"),
  category: z.string().min(1, "Choose a category"),
});

export const messageSchema = z.object({
  body: z.string().trim().min(1, "Write a message").max(1000, "Keep messages under 1000 characters"),
});

export const reviewSchema = z.object({
  rating: z.coerce.number().int().min(1).max(5),
  body: z.string().trim().min(10, "Add a little detail to your review"),
});

export type RegistrationInput = z.infer<typeof registrationSchema>;
export type ClientProfileInput = z.infer<typeof clientProfileSchema>;
export type FreelancerProfileInput = z.infer<typeof freelancerProfileSchema>;
export type KycInput = z.infer<typeof kycSchema>;
export type WorkRequestInput = z.infer<typeof workRequestSchema>;
