import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { ENV } from "./env";
import logger from "#/utils/logger";

const connectionString = `postgresql://${ENV.POSTGRES_USER}:${ENV.POSTGRES_PASSWORD}@localhost:5432/${ENV.POSTGRES_DB}`;

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({
  adapter,
  log:
    process.env.NODE_ENV === "development"
      ? ["query", "error", "warn"]
      : ["error"],
});

const connectDB = async () => {
  try {
    await prisma.$connect();
    logger.info("Database connected");
  } catch (error) {
    logger.error("Error connecting to the database:", error);
    process.exit(1); // Exit the process with an error code
  }
};

const disconnectDB = async () => {
  try {
    await prisma.$disconnect();
    logger.info("Database disconnected");
  } catch (error) {
    logger.error("Error disconnecting from the database:", error);
  }
};

export { connectDB, disconnectDB, prisma };
