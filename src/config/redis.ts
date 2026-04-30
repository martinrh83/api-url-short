import logger from "#/utils/logger";
import { createClient } from "redis";

const redisClient = createClient();

redisClient.on("error", (err) => {
  logger.error("Redis Client Error:", err);
});

redisClient.on("connect", () => {
  logger.info("✅ Redis connected successfully");
});

redisClient.on("reconnecting", () => {
  logger.warn("⚠️  Redis reconnecting...");
});

redisClient.on("ready", () => {
  logger.info("✅ Redis client ready");
});

// Connect to Redis
export const connectRedis = async () => {
  try {
    await redisClient.connect();
  } catch (error) {
    logger.error("Failed to connect to Redis:", error);
    throw error;
  }
};

export const disconnectRedis = async () => {
  try {
    await redisClient.close();
    logger.info("Redis disconnected successfully");
  } catch (error) {
    logger.error("Error disconnecting from Redis:", error);
  }
};

export default redisClient;
