export const logger = {
  info: (message: string, data?: any) => {
    console.log(`ℹ️  ${message}`, data || '');
  },
  success: (message: string, data?: any) => {
    console.log(`✅ ${message}`, data || '');
  },
  error: (message: string, error?: any) => {
    console.error(`❌ ${message}`, error || '');
  },
  warn: (message: string, data?: any) => {
    console.warn(`⚠️  ${message}`, data || '');
  },
  debug: (message: string, data?: any) => {
    if (process.env.DEBUG === 'true') {
      console.log(`🐛 ${message}`, data || '');
    }
  }
};