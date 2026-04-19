import { ValidationError } from "#/utils/error";
import logger from "#/utils/logger";
import type { NextFunction, Request, Response } from "express";
import { z } from "zod";

export const validateRequest = <T>(schema: z.ZodSchema<T>) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    //logger.info(result);
    if (!result.success) {
      /* return res.status(400).json({
        message: "Validation failed",
        errors: result.error.format(),
      }); */
      //throw new ValidationError("Validation failed");

      throw new ValidationError(
        "Validation failed",
        result.error.issues.map((err) => ({
          field: err.path.join("."),
          message: err.message,
        })),
      );
    }
    next();
  };
};
