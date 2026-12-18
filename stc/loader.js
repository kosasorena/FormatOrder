import { parseFormatOrder } from './parser.js';

/**
 * Loader utility for FormatOrder (.fo) files.
 */
export class FormatOrderLoader {
  static parse(rawText, parseOptions = {}) {
    return parseFormatOrder(rawText, parseOptions);
  }

  static async loadFromUrl(url, parseOptions = {}) {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Failed to load .fo file: ${res.status} ${res.statusText}`);
    }
    return this.parse(await res.text(), parseOptions);
  }

  static async loadFromFile(file, parseOptions = {}) {
    return this.parse(await file.text(), parseOptions);
  }
}
