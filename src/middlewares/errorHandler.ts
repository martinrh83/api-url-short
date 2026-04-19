import { Prisma } from "#/generated/prisma/client";
import { AppError } from "#/utils/error";
import logger from "#/utils/logger";
import type {
  ErrorRequestHandler,
  NextFunction,
  Request,
  Response,
} from "express";

const errorHandler: ErrorRequestHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  //LOG ERROR
  logger.error("Error occurred:", {
    error: err.message,
    path: req.path,
    method: req.method,
    //stack: err.stack,
  });

  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      code: err.code,
      message: err.message,
      errors: err.errors,
    });
    return;
  }
  if (err.name === "PrismaClientKnownRequestError") {
    const prismaError = err as any;
    if (prismaError.code === "P2002") {
      return res.status(409).json({
        status: "error",
        code: "CONFLICT",
        message: "Resource already exists",
        errors: [
          {
            field: prismaError.meta?.target?.[0] || "unknown",
            message: "Already exists",
          },
        ],
      });
    }
    if (prismaError.code === "P2025") {
      return res.status(404).json({
        status: "error",
        code: "NOT_FOUND",
        message: "Resource not found",
      });
    }
  }
  return res.status(500).json({
    code: "INTERNAL_SERVER_ERROR",
    message: "An unexpected error occurred",
  });
};

export default errorHandler;
