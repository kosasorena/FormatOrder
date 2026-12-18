# FormatOrder (`.fo`)

WebブラウザやNode.jsで使える、コメント・型指定対応の `.fo` テンプレートファイルローダーです。

## Quick Start

```javascript
import { FormatOrderLoader } from './src/index.js';

const fo = await FormatOrderLoader.loadFromUrl('./examples/types-and-comments/advanced.fo');
const output = fo.format(
  { Text: 'Hello, World!', Repeat: 3 },
  { strict: true, escapeStrings: true }
);
console.log(output);
// print ("Hello, World!" * 3)
```

## `.fo` ファイルの書き方

```fo
// Python の print 出力用フォーマット
/*
  Text: 表示する文言
  Repeat: 繰り返し回数
*/
"print (\"{Text:string}\" * {Repeat:number})"
```

### 対応型
| 型 | 説明 |
|----|------|
| `string` | 文字列（型省略時のデフォルト） |
| `number` | 数値 |
| `boolean` | 真偽値（`true`/`false`/`1`/`0`/`yes`/`no`/`on`/`off`） |
| `array` / `string[]` | 文字列配列またはカンマ区切り文字列（JSON出力） |
| `number[]` | 数値配列またはカンマ区切り数値（JSON出力） |
| `json` | JSON文字列またはオブジェクト |

## Test

```bash
npm test
```

## License

MIT
