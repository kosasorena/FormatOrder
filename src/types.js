/**
 * Supported FormatOrder placeholder types.
 */
export const SUPPORTED_TYPES = new Set([
  'string',
  'number',
  'boolean',
  'array',
  'string[]',
  'number[]',
  'json',
]);

/**
 * Coerce and optionally validate a value for a given placeholder type.
 *
 * @param {*} value
 * @param {string} type
 * @param {string} key
 * @param {{ strict?: boolean, escapeStrings?: boolean }} [options]
 * @returns {string|null}
 */
export function coerceValue(value, type, key, { strict = false, escapeStrings = false } = {}) {
  if (value === undefined || value === null) {
    if (strict) {
      throw new Error(`Missing value for "${key}" (${type})`);
    }
    return null;
  }

  switch (type) {
    case 'number': {
      const num = typeof value === 'number' ? value : Number(String(value).trim());
      if (Number.isNaN(num) || !Number.isFinite(num)) {
        if (strict) throw new TypeError(`"${key}" must be a valid number, got: ${value}`);
        return String(value);
      }
      return String(num);
    }

    case 'boolean': {
      let bool;
      if (typeof value === 'boolean') {
        bool = value;
      } else {
        const normalized = String(value).trim().toLowerCase();
        if (['true', '1', 'yes', 'on'].includes(normalized)) bool = true;
        else if (['false', '0', 'no', 'off'].includes(normalized)) bool = false;
        else if (strict) throw new TypeError(`"${key}" must be a boolean, got: ${value}`);
        else return String(value);
      }
      return String(bool);
    }

    case 'array':
    case 'string[]': {
      const arr = Array.isArray(value)
        ? value.map(String)
        : String(value).split(',').map((s) => s.trim()).filter(Boolean);
      return JSON.stringify(arr);
    }

    case 'number[]': {
      const rawArr = Array.isArray(value)
        ? value
        : String(value).split(',').map((s) => s.trim()).filter(Boolean);
      const nums = rawArr.map((v) => {
        const n = typeof v === 'number' ? v : Number(v);
        if (Number.isNaN(n) || !Number.isFinite(n)) {
          if (strict) throw new TypeError(`"${key}" element must be a number, got: ${v}`);
          return v;
        }
        return n;
      });
      return JSON.stringify(nums);
    }

    case 'json': {
      if (typeof value === 'string') {
        try {
          return JSON.stringify(JSON.parse(value));
        } catch (e) {
          if (strict) throw new SyntaxError(`"${key}" must be valid JSON: ${e.message}`);
          return value;
        }
      }
      return JSON.stringify(value);
    }

    case 'string':
    default: {
      const str = String(value);
      if (!escapeStrings) return str;
      return str
        .replace(/\\/g, '\\\\')
        .replace(/"/g, '\\"')
        .replace(/\r?\n/g, '\\n');
    }
  }
}
