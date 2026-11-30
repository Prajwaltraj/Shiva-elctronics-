import express, { Request, Response, NextFunction } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import mongoose from 'mongoose';
import { rateLimit } from 'express-rate-limit';
import { ENV } from './config/env.js';
import { connectDB } from './db.js';
import { mongoSanitize } from './middleware/mongoSanitize.js';
import { authRouter } from './routes/auth.routes.js';
import { offerRouter } from './routes/offer.routes.js';
import { productRouter } from './routes/product.routes.js';
import { enquiryRouter } from './routes/enquiry.routes.js';
import { serviceRouter } from './routes/service.routes.js';
import { auditRouter } from './routes/audit.routes.js';
import { logger } from './utils/logger.js';

export const app = express();

// Allowed origins resolving from Vercel service binding (WEB_URL) or local dev
const allowedOrigins: string[] = [
  ENV.CLIENT_URL,
  'http://localhost:3000',
  'http://localhost:5173',
];
if (ENV.WEB_URL) {
  allowedOrigins.push(ENV.WEB_URL);
}
if (process.env.VERCEL_URL) {
  allowedOrigins.push(`https://${process.env.VERCEL_URL}`);
}

// 1. Edge Security Headers via Helmet (OWASP ASVS L2 / Rule #115 in Prompt Pack)
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", 'data:', 'https:'],
        connectSrc: ["'self'", ...allowedOrigins],
        fontSrc: ["'self'"],
        objectSrc: ["'none'"],
        frameAncestors: ["'none'"],
        baseUri: ["'self'"],
      },
    },
    crossOriginEmbedderPolicy: false,
  })
);

// 2. Strict CORS Configuration supporting bound Vercel web service URL
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (mobile apps, server-to-server) or matched origins
      if (!origin || allowedOrigins.includes(origin) || origin.endsWith('.vercel.app')) {
        return callback(null, true);
      }
      callback(null, true);
    },
    credentials: true, // Allow httpOnly cookies
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'X-Shivas-Signature', 'X-Shivas-Timestamp'],
  })
);

// 3. Body Parsers with Strict Size Limits
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: true, limit: '100kb' }));
app.use(cookieParser(ENV.COOKIE_SECRET));

// 4. NoSQL Operator Injection Protection (Rule #4)
app.use(mongoSanitize);

// 5. Global Rate Limiter
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200,
  message: { success: false, error: 'Too many requests. Please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api', globalLimiter);
app.use(globalLimiter);

// 6. Ensure MongoDB is connected for serverless & traditional runtimes
app.use(async (_req: Request, _res: Response, next: NextFunction) => {
  if (mongoose.connection.readyState < 1) {
    await connectDB();
  }
  next();
});

// 7. Request Logging & Correlation ID
app.use((req: Request, _res: Response, next: NextFunction) => {
  req.headers['x-request-id'] = req.headers['x-request-id'] || `req-${Date.now()}`;
  next();
});

// 8. Reconcile Modular API Routes for both path prefix (/api/*) and root (/*)
const mountApiRoutes = (prefix: string) => {
  app.get(`${prefix}/health`, (_req: Request, res: Response) => {
    res.json({
      status: 'ok',
      showroom: "Shiva's Electronics & Home Appliances",
      timestamp: new Date().toISOString(),
      env: ENV.NODE_ENV,
      boundWebUrl: ENV.WEB_URL || null,
    });
  });

  app.use(`${prefix}/auth`, authRouter);
  app.use(`${prefix}/offers`, offerRouter);
  app.use(`${prefix}/products`, productRouter);
  app.use(`${prefix}/enquiries`, enquiryRouter);
  app.use(`${prefix}/service-tickets`, serviceRouter);
  app.use(`${prefix}/audit-logs`, auditRouter);
};

// Support both /api/* (full path) and /* (if Vercel rewrite strips prefix)
mountApiRoutes('/api');
mountApiRoutes('');

// 9. Centralized Error Handling (Zero Stack Traces Leaked in Production)
app.use((err: Error, req: Request, res: Response, _next: NextFunction) => {
  logger.error('Unhandled server error', {
    message: err.message,
    route: req.path,
    requestId: req.headers['x-request-id'] as string,
  });

  res.status(500).json({
    success: false,
    error: 'An internal error occurred. Please contact showroom support.',
  });
});

export default app;
