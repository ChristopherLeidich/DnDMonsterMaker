import winston from "winston";
import * as path from "path";
import * as fs from "fs";

const startTimestamp = new Date()
  .toISOString()
  .replace(/[:.]/g, "-");

// Logs-Verzeichnis relativ zum aktuellen Arbeitsverzeichnis des Prozesses
const logsDir = path.resolve(process.cwd(), "logs");

// Debug: prüfe, was im Container ankommt
console.log("LOGGER INIT", {
  LOGGING: process.env.LOGGING,
  NODE_ENV: process.env.NODE_ENV,
  cwd: process.cwd(),
  logsDir,
});

if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

const logger = winston.createLogger({
  level: process.env["LOGGING"] === "true" ? "info" : "error",
  format: winston.format.combine(
    winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    winston.format.printf(({ timestamp, level, message }) => {
      return `${timestamp} [${level.toUpperCase()}] ${message}`;
    })
  ),
  transports: [
    new winston.transports.File({
      filename: path.join(logsDir, `log-${startTimestamp}.log`),
      maxsize: 5242880,
      maxFiles: 5,
    }),
    new winston.transports.File({
      filename: path.join(logsDir, `error-${startTimestamp}.log`),
      level: "error",
      maxsize: 5242880,
      maxFiles: 5,
    }),
  ],
});

// Console Output nur wenn LOGGING=true
if (process.env["LOGGING"] === "true") {
  logger.add(new winston.transports.Console());
}

// Bei "production" nur Warn/Errors loggen
if (process.env["NODE_ENV"] === "production") {
  logger.level = "warn";
}

export default logger;