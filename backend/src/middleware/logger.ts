const LOGGING_ENABLED = process.env.LOGGING === 'true';

export const logger = {
  info: (message: string, data?: any) => {
    if (LOGGING_ENABLED) console.log(`ℹ️  ${message}`, data || '');
  },
  success: (message: string, data?: any) => {
    if (LOGGING_ENABLED) console.log(`✅ ${message}`, data || '');
  },
  error: (message: string, error?: any) => {
    if (LOGGING_ENABLED) console.error(`❌ ${message}`, error || '');
  },
  warn: (message: string, data?: any) => {
    if (LOGGING_ENABLED) console.warn(`⚠️  ${message}`, data || '');
  },
  debug: (message: string, data?: any) => {
    if (LOGGING_ENABLED && process.env.DEBUG === 'true') {
      console.log(`🐛 ${message}`, data || '');
    }
  }
};