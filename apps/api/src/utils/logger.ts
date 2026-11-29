import { hashIp } from './crypto.js';

export interface LogEntry {
  level: 'info' | 'warn' | 'error' | 'security';
  message: string;
  requestId?: string;
  route?: string;
  status?: number;
  durationMs?: number;
  ipHash?: string;
  adminId?: string;
  action?: string;
  timestamp: string;
  metadata?: Record<string, unknown>;
}

export const logger = {
  log: (entry: Omit<LogEntry, 'timestamp'>) => {
    const fullEntry: LogEntry = {
      ...entry,
      timestamp: new Date().toISOString(),
    };
    // Structured JSON log output for CERT-In 180-day compliance
    console.log(JSON.stringify(fullEntry));
  },

  info: (message: string, meta?: Record<string, unknown>) => {
    logger.log({ level: 'info', message, metadata: meta });
  },

  warn: (message: string, meta?: Record<string, unknown>) => {
    logger.log({ level: 'warn', message, metadata: meta });
  },

  error: (message: string, meta?: Record<string, unknown>) => {
    logger.log({ level: 'error', message, metadata: meta });
  },

  security: (action: string, adminId: string, ip: string, meta?: Record<string, unknown>) => {
    logger.log({
      level: 'security',
      message: `SECURITY_EVENT: ${action}`,
      action,
      adminId,
      ipHash: hashIp(ip),
      metadata: meta,
    });
  },
};
