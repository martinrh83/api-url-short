import z from "zod";

export const UrlSchema = z.object({
  originalUrl: z.url({ error: "Invalid URL format" }),
});

export type UrlSchemaType = z.infer<typeof UrlSchema>;
