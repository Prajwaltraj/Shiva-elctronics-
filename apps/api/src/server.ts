import mongoose from 'mongoose';
import { app } from './app.js';
import { ENV } from './config/env.js';
import { logger } from './utils/logger.js';

async function startServer() {
  try {
    // Connect to MongoDB Atlas (India region: AWS ap-south-1) or local MongoDB instance
    logger.info('Connecting to MongoDB database in India region...');
    await mongoose.connect(ENV.MONGODB_URI);
    logger.info('✅ MongoDB connection established successfully.');

    // Start HTTP Server
    app.listen(ENV.PORT, () => {
      logger.info(`🚀 Shiva's Electronics API server running on port ${ENV.PORT} [${ENV.NODE_ENV}]`);
      logger.info(`🔒 Security controls active: Helmet, Zod, Argon2id, TOTP MFA, AES-256-GCM Encryption`);
    });
  } catch (error) {
    logger.error('Failed to start API server', { error: String(error) });
    // In local development without MongoDB daemon running, allow app to run in mock/standby mode for unit tests
    if (ENV.NODE_ENV === 'development') {
      logger.warn('Starting Express server in development standalone mode...');
      app.listen(ENV.PORT, () => {
        logger.info(`🚀 API running on port ${ENV.PORT} (Standalone Dev Mode)`);
      });
    } else {
      process.exit(1);
    }
  }
}

startServer();
