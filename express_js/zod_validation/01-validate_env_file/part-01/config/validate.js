import {z, ZodError} from "zod";

// validate environment variables of a .env file
const envValidationSchema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(5000),
  HOST: z.string().min(1).default("localhost"),
  DATABASE_URL: z.string().min(1),
  JWT_SECRET: z.string().min(20),
  NODE_ENV: z.enum(["development", "production", "test"])
});

// validate a user's data
const userValidationSchema = z.object({
  username: z.string().min(1).max(20),
  email: z.email(),
  password: z.string().min(8).max(20)
});