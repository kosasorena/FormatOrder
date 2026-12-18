# FormatOrder (.fo) Specification

## Overview
FormatOrder (`.fo`) is a lightweight template format for generating code or text snippets with comments and typed placeholders.

## Comments
- Single-line comments: `// ...` or `# ...`
- Block comments: `/* ... */`

## Placeholders
Use `{Name}` or `{Name:type}`. If omitted, the default type is `string`.

| Type | Description |
|------|-------------|
| `string` | Plain text string |
| `number` | Numeric value |
| `boolean` | `true` / `false` (`1`, `0`, `yes`, `no`, `on`, `off`) |
| `array` / `string[]` | Array or comma-separated strings serialized as JSON |
| `number[]` | Array or comma-separated numbers serialized as JSON |
| `json` | Valid JSON string or object |
