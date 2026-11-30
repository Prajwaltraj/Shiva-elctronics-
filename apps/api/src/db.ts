import mongoose from 'mongoose';
import { ENV } from './config/env.js';
import { logger } from './utils/logger.js';

let isConnected = false;

/**
 * Connect to MongoDB with connection reuse for serverless & long-running environments.
 */
export async function connectDB(): Promise<void> {
  if (isConnected || mongoose.connection.readyState >= 1) {
    return;
  }

  try {
    await mongoose.connect(ENV.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    isConnected = true;
    logger.info('✅ MongoDB connection established');
  } catch (err) {
    logger.warn('MongoDB connection deferred or failed (standalone/mock mode)', {
      error: String(err),
    });
  }
}
