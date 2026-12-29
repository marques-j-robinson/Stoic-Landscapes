import { betterAuth } from "better-auth";
import { db } from "@/lib/db";

export const auth = betterAuth({
    baseUrl: process.env.BETTER_AUT_URL,

    database: db,

    emailAndPassword: {
        enabled: true,
        disableSignUp: true,
        minPasswordLength: 12,
    },
});