import z from "zod";

export const signUpSchema = z.object({
    email: z.email(),
    firstName: z
        .string()
        .min(3, "Firstname must be at least 3 characters long")
        .max(
            20,
            "Firstname must not be more than 20 characters long",
        ),
    lastName: z
        .string()
        .min(3, "Lastname must be at least 3 characters long")
        .max(
            20,
            "Lastname must not be more than 20 characters long",
        ),
    password: z
        .string()
        .min(8, "Password must be at least 8 characters long"),
})

export type SignUpSchema = z.infer<typeof signUpSchema>

export const loginSchema = z.object({
    email: z.email(),
    password: z
        .string()
        .min(8, "Password must be at least 8 characters long"),
})

export type LoginSchema = z.infer<typeof loginSchema>