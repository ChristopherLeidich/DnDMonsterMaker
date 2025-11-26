const LOGGING_ENABLED = process.env.LOGGING_ENABLED !== 'false';

export const logger = {
  info: (message: string, data?: any) => {
    console.log(`[DEBUG] LOGGING env: "${process.env.LOGGING}"`); // <-- Temporär
    if (process.env.LOGGING === 'true') {
      console.log(`ℹ️  ${message}`, data || '');
    }
  },
  success: (message: string, data?: any) => {
    if (process.env.LOGGING === 'true') {
      console.log(`✅ ${message}`, data || '');
    }
  },
  error: (message: string, error?: any) => {
    if (process.env.LOGGING === 'true') {
      console.error(`❌ ${message}`, error || '');
    }
  },
  warn: (message: string, data?: any) => {
    if (process.env.LOGGING === 'true') {
      console.warn(`⚠️  ${message}`, data || '');
    }
  },
  debug: (message: string, data?: any) => {
    if (process.env.LOGGING === 'true' && process.env.DEBUG === 'true') {
      console.log(`🐛 ${message}`, data || '');
    }
  }
};