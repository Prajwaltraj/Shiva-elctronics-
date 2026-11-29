import express, { Request, Response, NextFunction } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { rateLimit } from 'express-rate-limit';
import { ENV } from './config/env.js';
import { mongoSanitize } from './middleware/mongoSanitize.js';
import { authRouter } from './routes/auth.routes.js';
import { offerRouter } from './routes/offer.routes.js';
import { productRouter } from './routes/product.routes.js';
import { enquiryRouter } from './routes/enquiry.routes.js';
import { serviceRouter } from './routes/service.routes.js';
import { auditRouter } from './routes/audit.routes.js';
import { logger } from './utils/logger.js';

export const app = express();

// 1. Edge Security Headers via Helmet (OWASP ASVS L2 / Rule #115 in Prompt Pack)
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", 'data:', 'https:'],
        connectSrc: ["'self'", ENV.CLIENT_URL],
        fontSrc: ["'self'"],
        objectSrc: ["'none'"],
        frameAncestors: ["'none'"],
        baseUri: ["'self'"],
      },
    },
    crossOriginEmbedderPolicy: false,
  })
);

// 2. Strict CORS Configuration
app.use(
  cors({
    origin: [ENV.CLIENT_URL, 'http://localhost:3000'],
    credentials: true, // Allow httpOnly cookies
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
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

// 6. Request Logging & Correlation ID
app.use((req: Request, _res: Response, next: NextFunction) => {
  req.headers['x-request-id'] = req.headers['x-request-id'] || `req-${Date.now()}`;
  next();
});

// 7. Health Check
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    showroom: "Shiva's Electronics & Home Appliances",
    timestamp: new Date().toISOString(),
    env: ENV.NODE_ENV,
  });
});

// 8. Mount Modular API Routes
app.use('/api/auth', authRouter);
app.use('/api/offers', offerRouter);
app.use('/api/products', productRouter);
app.use('/api/enquiries', enquiryRouter);
app.use('/api/service-tickets', serviceRouter);
app.use('/api/audit-logs', auditRouter);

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
    requestId: req.headers['x-request-id'],
  });
});
