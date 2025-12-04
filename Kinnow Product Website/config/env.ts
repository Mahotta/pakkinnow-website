import dotenv from 'dotenv';

dotenv.config();

interface EnvConfig {
  port: number;
  nodeEnv: string;
  mongoUri: string;
  jwtSecret: string;
  jwtExpire: string;
  frontendUrl: string;
  emailUser: string;
  emailPassword: string;
  stripeSecretKey: string;
  jazzcashMerchantId: string;
}

export const config: EnvConfig = {
  port: parseInt(process.env.PORT || '5000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/kinnow',
  jwtSecret: process. env.JWT_SECRET || 'your-secret-key',
  jwtExpire: process.env.JWT_EXPIRE || '7d',
  frontendUrl: process. env.FRONTEND_URL || 'http://localhost:3000',
  emailUser: process.env.EMAIL_USER || '',
  emailPassword: process.env.EMAIL_PASSWORD || '',
  stripeSecretKey: process. env.STRIPE_SECRET_KEY || '',
  jazzcashMerchantId: process.env.JAZZCASH_MERCHANT_ID || '',
};

export default config;