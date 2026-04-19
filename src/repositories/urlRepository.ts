import { prisma } from "#/config/db";
import type { Url } from "#/generated/prisma/client";
import type { CreateUrlInput } from "#/types/types";

export class UrlRepository {
  async create(data: CreateUrlInput): Promise<Url> {
    return await prisma.url.create({ data });
  }
  async findByShortCode(shortCode: string): Promise<Url | null> {
    return await prisma.url.findUnique({ where: { shortCode } });
  }
  async incrementClicks(shortCode: string): Promise<void> {
    await prisma.url.update({
      where: { shortCode },
      data: { clicks: { increment: 1 } },
    });
  }
}

export const urlRepository = new UrlRepository();
