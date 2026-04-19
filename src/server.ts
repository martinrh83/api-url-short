//https://www.youtube.com/watch?v=y7kvxIQQxtQ
import app from "#/app";
import { ENV } from "#/config/env";
import { disconnectDB } from "#/config/db";
import logger from "#/utils/logger";

const server = app.listen(ENV.PORT, () => {
  logger.info(`Server is running on port ${ENV.PORT}`);
});

process.on("unhandledRejection", (err) => {
  logger.error("Unhandled Rejection:", err);
  shutdown(1);
});
process.on("uncaughtException", (err) => {
  logger.error("Uncaught Exception:", err);
  shutdown(1);
});
process.once("SIGTERM", () => {
  logger.info("SIGTERM received, shutting down gracefully...");
  shutdown(0);
});

async function shutdown(exitCode: number) {
  try {
    await new Promise((resolve) => server.close(resolve));
    await disconnectDB();
  } catch (e) {
    logger.error("Error during shutdown:", e);
  } finally {
    process.exit(exitCode);
  }
}
