import { z } from "zod";

export const loginSchema = z.object({
    email: z
        .string()
        .trim()
        .min(1, "Email is required")
        .email("Please provide a valid email address")
        .max(255, "Email must not exceed 255 characters"),

    password: z
        .string()
        .min(1, "Password is required")
        .max(72, "Password must not exceed 72 characters"),
});

export const registerSchema = z.object({
    fullName: z
        .string()
        .trim()
        .min(2, "Name must be at least 2 characters")
        .max(100, "Name must not exceed 100 characters"),

    email: z
        .string()
        .trim()
        .min(1, "Email is required")
        .email("Please provide a valid email address")
        .max(255, "Email must not exceed 255 characters"),

    phone: z
        .string()
        .trim()
        .regex(
            /^(\+91[- ]?)?[6-9]\d{9}$/,
            "Enter a valid Indian mobile number"
        )
        .optional()
        .or(z.literal("")),

    password: z
        .string()
        .min(8, "Password must be at least 8 characters")
        .max(72, "Password must not exceed 72 characters"),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;