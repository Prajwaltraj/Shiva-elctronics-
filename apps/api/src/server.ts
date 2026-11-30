import { app } from './app.js';
import { ENV } from './config/env.js';
import { connectDB } from './db.js';
import { logger } from './utils/logger.js';

async function startServer() {
  try {
    logger.info('Connecting to MongoDB database in India region...');
    await connectDB();

    // Start HTTP Server (when running standalone, outside of Vercel serverless)
    app.listen(ENV.PORT, () => {
      logger.info(`🚀 Shiva's Electronics API server running on port ${ENV.PORT} [${ENV.NODE_ENV}]`);
      logger.info(`🔒 Security controls active: Helmet, Zod, Argon2id, TOTP MFA, AES-256-GCM Encryption`);
      if (ENV.WEB_URL) {
        logger.info(`🔗 Bound to frontend service at ${ENV.WEB_URL}`);
      }
    });
  } catch (error) {
    logger.error('Failed to start API server', { error: String(error) });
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

// Only start listener if executed directly (e.g., node dist/server.js or tsx src/server.ts)
if (!process.env.VERCEL) {
  startServer();
}

export default app;
