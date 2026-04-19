import { ENV } from "#/config/env";
import winston from "winston";

const { combine, timestamp, printf, colorize, json, errors } = winston.format;

const consoleFormat = combine(
  colorize({ all: true }),
  timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
  printf(({ level, message, timestamp, ...meta }) => {
    return `${timestamp} ${level}: ${message} ${Object.keys(meta).length ? JSON.stringify(meta, null, 2) : ""}`;
  }),
);

const fileFormat = combine(
  timestamp(),
  errors({ stack: true }),
  winston.format.printf(({ timestamp, message, level, stack }) =>
    stack
      ? `${timestamp} ${level}: ${message}\n${stack}\n`
      : `${timestamp} ${level}: ${message}`,
  ),
);

const logger = winston.createLogger({
  level: "info",
  transports: [new winston.transports.Console({ format: consoleFormat })],
});

if (ENV.NODE_ENV === "production") {
  logger.add(
    new winston.transports.File({
      filename: "logs/error.log",
      level: "error",
      format: fileFormat,
      maxsize: 5242880, // 5MB
      maxFiles: 5,
    }),
  );
}

export default logger;
