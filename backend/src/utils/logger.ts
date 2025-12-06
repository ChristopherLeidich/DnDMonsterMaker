import winston from "winston";
import * as path from "path";
import * as fs from "fs";

// Erstelle logs Ordner falls nicht vorhanden
const logsDir = path.join(__dirname, "../../logs");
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
    // Datei für alle Logs
    new winston.transports.File({
      filename: path.join(logsDir, "app.log"),
      maxsize: 5242880, // 5MB
      maxFiles: 5
    }),
    // Separate Datei für Errors
    new winston.transports.File({
      filename: path.join(logsDir, "error.log"),
      level: "error",
      maxsize: 5242880,
      maxFiles: 5
    })
  ]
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