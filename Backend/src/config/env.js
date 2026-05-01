import { config } from "dotenv";
import { z } from "zod";

config();

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  PORT: z.coerce.number(),

  CORS_ORIGINS: z.string(),

  MONGO_URL: z.string(),

  BACKEND_URL: z.string(),
  FRONTEND_URL: z.string(),
  JWT_SECRET: z.string(),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("❌ Invalid environment variables:", parsed.error.format());
  process.exit(1);
}

const envData = parsed.data;

export const env = envData;
