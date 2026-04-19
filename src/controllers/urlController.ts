import type { Request, Response } from "express";
import { urlService } from "#/services/urlService";
import type { CreateUrlInput } from "#/types/types";
import logger from "#/utils/logger";

export const createUrl = async (req: Request, res: Response) => {
  const url = await urlService.createUrl(req.body.originalUrl);
  res.status(201).json(url);
};

export const redirectToOriginalUrl = async (req: Request, res: Response) => {
  const { shortCode } = req.params;
  const url = await urlService.getUrl(shortCode as string);
  res.redirect(302, url.originalUrl);
  setImmediate(() =>
    urlService
      .incrementClicks(shortCode as string)
      .catch((error) =>
        logger.error(
          "Failed to increment click count for short code: " + shortCode,
          error,
        ),
      ),
  );
};
