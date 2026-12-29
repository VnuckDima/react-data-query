import { describe, it, expect, beforeEach } from 'vitest';
import { getErrorStatus, ApiError } from '../api/errors';

describe('api errors', () => {
  it('returns status for ApiError', () => {
    expect(getErrorStatus(new ApiError('boom', 429))).toBe(429);
  });

  it('returns undefined for unknown errors', () => {
    expect(getErrorStatus(new Error('x'))).toBeUndefined();
  });
});
