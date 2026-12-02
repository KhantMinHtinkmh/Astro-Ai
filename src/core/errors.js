export class AppError extends Error {
  constructor(code, message, cause) {
    super(message || code);
    this.name = 'AppError';
    this.code = code;
    if (cause) this.cause = cause;
  }
}

export const ENGINE_TIMEOUT = 'ENGINE_TIMEOUT';

export function errorMessage(error, t) {
  const code = error?.code || error?.message;
  const map = {
    ENGINE_TIMEOUT: 'error.timeout',
    insufficient_funds: 'error.funds',
    trial_already_used: 'error.trialUsed',
    invalid_token: 'error.token',
    auth: 'error.auth',
  };
  const key = map[code];
  return key && t ? t(key) : (error?.message || 'error.generic');
}
