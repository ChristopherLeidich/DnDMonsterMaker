import winston from "winston";

const logger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.printf(({ timestamp, level, message }) => {
      return `${timestamp} [${level.toUpperCase()}] ${message}`;
    })
  ),
  transports: [
    // Ausgabe für Docker (STDOUT)
    new winston.transports.Console(),
  ]
});

// Bei "production" nur Warn/Errors loggen:
if (process.env.NODE_ENV === "production") {
  logger.level = "warn";
}

export default logger;