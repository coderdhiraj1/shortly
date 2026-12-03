import { z } from 'zod';

export const sendInviteSuperadminSchema = z.object({
    companyName: z
        .string()
        .min(1, { message: "Company name is required" })
        .trim(),
    emailId: z
        .string()
        .email({ message: "Invalid email address" })
        .toLowerCase()
        .trim()
});

export const sendInviteAdminSchema = z.object({
    emailId: z
        .string()
        .email({ message: "Invalid email address" })
        .toLowerCase()
        .trim()
});