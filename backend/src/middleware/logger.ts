import * as fs from 'fs';
import * as path from 'path';

const LOG_DIR = path.join(__dirname, '../../logs');
const LOG_FILE = path.join(LOG_DIR, 'app.log');

// Erstelle logs Ordner falls nicht vorhanden
if (!fs.existsSync(LOG_DIR)) {
  fs.mkdirSync(LOG_DIR, { recursive: true });
}

const writeLog = (level: string, message: string, data?: any) => {
  if (process.env.LOGGING !== 'true') return;

  const timestamp = new Date().toISOString();
  const logMessage = `[${timestamp}] [${level}] ${message}${data ? ' ' + JSON.stringify(data) : ''}`;

  // In Datei schreiben
  fs.appendFileSync(LOG_FILE, logMessage + '\n', 'utf8');

  // Optional auch in Console
  if (process.env.LOG_TO_CONSOLE === 'true') {
    console.log(logMessage);
  }
};

export const logger = {
  info: (message: string, data?: any) => {
    writeLog('INFO', message, data);
  },
  success: (message: string, data?: any) => {
    writeLog('SUCCESS', `✅ ${message}`, data);
  },
  error: (message: string, error?: any) => {
    writeLog('ERROR', `❌ ${message}`, error);
  },
  warn: (message: string, data?: any) => {
    writeLog('WARN', `⚠️  ${message}`, data);
  },
  debug: (message: string, data?: any) => {
    if (process.env.DEBUG === 'true') {
      writeLog('DEBUG', `🐛 ${message}`, data);
    }
  }
};