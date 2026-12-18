import { SUPPORTED_TYPES, coerceValue } from './types.js';

const TOKEN_REGEX = /\{([^{}]+)\}/g;

/**
 * Strip block comments (/* ... *\/) and line comments (// ..., # ...) from .fo text.
 *
 * @param {string} rawText
 * @returns {string}
 */
export function stripComments(rawText) {
  return rawText
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|\s)(?:\/\/|#).*$/gm, '$1');
}

/**
 * Parse a FormatOrder (.fo) template string.
 *
 * @param {string} rawText
 * @param {{ strict?: boolean }} [parseOptions]
 */
export function parseFormatOrder(rawText, parseOptions = {}) {
  const { strict = false } = parseOptions;

  let template = stripComments(rawText).trim();
  if (template.startsWith('"') && template.endsWith('"')) {
    template = template.slice(1, -1);
  }

  const fieldMap = new Map();

  for (const match of template.matchAll(TOKEN_REGEX)) {
    const inner = match[1].trim();
    const colonIndex = inner.indexOf(':');
    const name = (colonIndex === -1 ? inner : inner.slice(0, colonIndex)).trim();
    const rawType = (colonIndex === -1 ? 'string' : inner.slice(colonIndex + 1)).trim().toLowerCase();

    if (!name) {
      throw new Error(`Invalid placeholder: ${match[0]}`);
    }

    const type = SUPPORTED_TYPES.has(rawType) ? rawType : 'string';
    if (strict && colonIndex !== -1 && !SUPPORTED_TYPES.has(rawType)) {
      throw new TypeError(`Unsupported type "${rawType}" on placeholder "${name}"`);
    }

    if (!fieldMap.has(name)) {
      fieldMap.set(name, { name, type, raw: match[0] });
    }
  }

  const fields = [...fieldMap.values()];
  const placeholders = fields.map((f) => f.name);

  return {
    template,
    fields,
    placeholders,
    /**
     * Format the template with the given values.
     *
     * @param {Record<string, *>} [values]
     * @param {{ strict?: boolean, escapeStrings?: boolean }} [options]
     * @returns {string}
     */
    format(values = {}, options = {}) {
      return template.replace(TOKEN_REGEX, (match, inner) => {
        const colonIndex = inner.indexOf(':');
        const key = (colonIndex === -1 ? inner : inner.slice(0, colonIndex)).trim();
        const field = fieldMap.get(key);
        const type = field ? field.type : 'string';

        if (!Object.prototype.hasOwnProperty.call(values, key)) {
          if (options.strict) {
            throw new Error(`Missing value for placeholder "${key}"`);
          }
          return match;
        }

        const coerced = coerceValue(values[key], type, key, options);
        return coerced === null ? match : coerced;
      });
    },
  };
}
