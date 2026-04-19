import { Prisma, type Url } from "#/generated/prisma/client";
import { urlRepository } from "#/repositories/urlRepository";
import type { OriginalUrlInput } from "#/types/types";
import {
  ConflictError,
  InternalServerError,
  NotFoundError,
} from "#/utils/error";
import { shortcodeService } from "./shortcodeService";

export class UrlService {
  async createUrl(originalUrl: OriginalUrlInput): Promise<Url> {
    const maxRetries = 5;
    for (let i = 0; i < maxRetries; i++) {
      const shortCode = shortcodeService.generateShortcode();
      try {
        return await urlRepository.create({ originalUrl, shortCode });
      } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError) {
          if (error.code === "P2002" && i < maxRetries - 1) {
            continue; //P2002 code for  Unique constraint violation - retry
          }
        }
        throw new ConflictError(
          "Unable to generate unique short code. Please try again.",
        );
      }
    }
    throw new InternalServerError(
      "Failed to create short URL after maximum retries",
    );
  }

  async getUrl(shortCode: string): Promise<Url> {
    const url = await urlRepository.findByShortCode(shortCode);
    if (!url) {
      throw new NotFoundError("Short URL not found");
    }
    return url;
  }

  async incrementClicks(shortCode: string): Promise<void> {
    await urlRepository.incrementClicks(shortCode);
  }
}

export const urlService = new UrlService();
