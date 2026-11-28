import "../config/env.js";
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { getNativeClient } from "../config/db.js";

const { client, db } = getNativeClient();

const clientUrl = process.env.CLIENT_URL || "http://localhost:3000";
const authUrl = process.env.BETTER_AUTH_URL || "http://localhost:5000";

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),
  secret: process.env.BETTER_AUTH_SECRET || "zayra-dev-secret-change-in-production-32chars",
  baseURL: authUrl,
  trustedOrigins: [clientUrl, "http://localhost:3000", "http://127.0.0.1:3000"],
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "customer",
        input: false,
      },
    },
  },
});
