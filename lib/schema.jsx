import { z } from 'zod';

const services = ["UI/UX", "Branding", "Web Dev", "Mobile App"];

export const clientOnboardingSchema = z.object({
    fullName: z
        .string()
        .min(2, "Full name must be at least 2 characters long.")
        .max(80, "Full name cannot exceed 80 characters.")
        .regex(/^[a-zA-Z'-\s]+$/, "Full name can only contain letters, spaces, hyphens, and apostrophes."),
    email: z.string().email("Please enter a valid email address."),
    companyName: z
        .string()
        .min(2, "Company name must be at least 2 characters long.")
        .max(100, "Company name cannot exceed 100 characters."),
    services: z
        .array(z.enum(services))
        .min(1, "Please select at least one service."),
    budgetUsd: z
        .number()
        .int()
        .min(100, "Budget must be at least $100.")
        .max(1000000, "Budget cannot exceed $1,000,000.")
        .optional()
        .or(z.literal('')),
    projectStartDate: z
        .date()
        .min(new Date(new Date().setHours(0, 0, 0, 0)), "Project start date cannot be in the past."),
    acceptTerms: z
        .boolean()
        .refine((val) => val === true, "You must accept the terms and conditions."),
});
