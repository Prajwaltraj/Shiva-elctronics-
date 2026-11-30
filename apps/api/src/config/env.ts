import { z } from 'zod';
import dotenv from 'dotenv';

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.string().default('5000').transform(Number),
  CLIENT_URL: z.string().default(process.env.WEB_URL || 'http://localhost:3000'),
  WEB_URL: z.string().optional().default(process.env.WEB_URL || ''),
  MONGODB_URI: z.string().default('mongodb://localhost:27017/shivas_electronics'),
  
  // 32-byte hex key for AES-256-GCM field encryption
  FIELD_ENCRYPTION_KEY: z
    .string()
    .length(64, 'FIELD_ENCRYPTION_KEY must be a 64-character (32-byte) hex string')
    .default('0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef'),

  JWT_SECRET: z.string().min(32, 'JWT_SECRET must be at least 32 characters').default('super_secret_jwt_key_at_least_32_characters_long'),
  SESSION_SECRET: z.string().min(16).default('secure_session_secret_16_chars'),
  COOKIE_SECRET: z.string().min(16).default('secure_cookie_secret_16_chars'),

  MFA_ISSUER: z.string().default("Shiva's Electronics"),
  N8N_WEBHOOK_SECRET: z.string().default('local_dev_n8n_hmac_secret_32_chars_long'),
  N8N_BASE_URL: z.string().default('http://localhost:5678'),
});

const parseEnv = () => {
  const result = envSchema.safeParse(process.env);
  if (!result.success) {
    console.error('❌ FATAL: Invalid or missing environment configuration:');
    console.error(result.error.format());
    process.exit(1);
  }
  return result.data;
};

export const ENV = parseEnv();
