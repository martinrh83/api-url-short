import { Url } from "#/generated/prisma/client";

export type CreateUrlInput = Pick<Url, "originalUrl" | "shortCode">;
export type OriginalUrlInput = Url["originalUrl"];
