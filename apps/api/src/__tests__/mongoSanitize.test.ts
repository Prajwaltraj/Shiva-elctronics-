import { describe, it, expect, vi } from 'vitest';
import { mongoSanitize } from '../middleware/mongoSanitize.js';
import { Request, Response } from 'express';

describe('NoSQL Operator Injection Prevention Middleware', () => {
  it('strips malicious operators like $gt, $ne, and $where from request body', () => {
    const req = {
      body: {
        username: 'admin',
        password: { $ne: 'random' }, // Classic NoSQL injection bypass attempt
        filter: {
          $gt: '',
          validKey: 'allowedValue',
        },
      },
      query: {},
      params: {},
    } as unknown as Request;

    const res = {} as Response;
    const next = vi.fn();

    mongoSanitize(req, res, next);

    expect(next).toHaveBeenCalled();
    expect(req.body.username).toBe('admin');
    expect(req.body.password).toEqual({}); // $ne stripped
    expect(req.body.filter).toEqual({ validKey: 'allowedValue' }); // $gt stripped
  });

  it('strips dotted path injection keys intended for prototype pollution', () => {
    const req = {
      body: {
        '__proto__.polluted': 'value',
        'constructor.prototype': 'value',
        normalField: 'clean',
      },
      query: {},
      params: {},
    } as unknown as Request;

    const res = {} as Response;
    const next = vi.fn();

    mongoSanitize(req, res, next);

    expect(next).toHaveBeenCalled();
    expect(req.body.normalField).toBe('clean');
    expect((req.body as any)['__proto__.polluted']).toBeUndefined();
    expect((req.body as any)['constructor.prototype']).toBeUndefined();
  });
});
