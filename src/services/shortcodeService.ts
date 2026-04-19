import { customAlphabet } from "nanoid";
export class ShortcodeService {
  generateShortcode(length: number = 7): string {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    const nanoid = customAlphabet(chars, length); //returns a function configured with the specified alphabet and length
    return nanoid();
  }
}

export const shortcodeService = new ShortcodeService();
