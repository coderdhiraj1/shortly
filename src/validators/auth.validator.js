import { z } from 'zod';

export const loginSchema = z.object({
    emailId: z
        .string()
        .email({ message: "Invalid email address" })
        .toLowerCase()
        .trim(),
    password: z
        .string()
        .min(6, { message: "Password must be at least 6 characters long" }),

});