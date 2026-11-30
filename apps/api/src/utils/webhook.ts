import crypto from 'node:crypto';
import { ENV } from '../config/env.js';
import { logger } from './logger.js';

/**
 * Dispatch an HMAC-SHA256 signed event webhook to self-hosted n8n automation engine.
 * Never exposes raw personal data; endpoints enforce DPDP Act 2023 consent validation.
 */
export async function dispatchN8nWebhook(
  endpointPath: string,
  payload: Record<string, unknown>
): Promise<boolean> {
  const baseUrl = process.env.N8N_URL || ENV.N8N_BASE_URL;
  const url = `${baseUrl.replace(/\/$/, '')}/${endpointPath.replace(/^\//, '')}`;
  const timestamp = new Date().toISOString();
  const bodyString = JSON.stringify({ ...payload, timestamp });
  const signature = crypto
    .createHmac('sha256', ENV.N8N_WEBHOOK_SECRET)
    .update(bodyString)
    .digest('hex');

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3500);

    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shivas-Signature': signature,
        'X-Shivas-Timestamp': timestamp,
      },
      body: bodyString,
      signal: controller.signal,
    });

    clearTimeout(timeout);
    return res.ok;
  } catch (err) {
    logger.warn('n8n webhook notification skipped or unreachable (offline/local mode)', {
      url,
      error: String(err),
    });
    return false;
  }
}
