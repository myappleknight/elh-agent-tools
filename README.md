# ELH Text Conversion API — 簡繁台港互轉・日文漢字・美英拼寫

**English** · [中文](#中文)

Converts text between **Simplified, Traditional, Taiwan and Hong Kong Chinese** (characters and regional vocabulary), **Japanese Shinjitai kanji**, and **American/British English spelling**, and lists every vocabulary change it made. Pay per call with [x402](https://x402.org) (USDC on Base). No account, no API key.

| | |
|---|---|
| Website | https://api.easylifehub.net/tools/ |
| Developer docs | https://api.easylifehub.net/tools/docs |
| REST | `POST https://api.easylifehub.net/tools/v1/convert` |
| Remote MCP | `https://api.easylifehub.net/tools/mcp` (Streamable HTTP) |
| OpenAPI | https://api.easylifehub.net/tools/openapi.json |
| Price | 0.002 USDC up to 2,000 characters · 0.005 USDC up to 20,000 · same for every mode |
| Free trial | `POST /tools/v1/demo` — 300 characters, 20/day |
| Pay in a browser wallet | https://api.easylifehub.net/tools/pay |

### Modes (19)

| Group | Modes |
|---|---|
| Simplified ↔ Taiwan | `s2twp` (default, with Taiwan vocabulary) · `s2tw` · `tw2sp` (with mainland vocabulary) · `tw2s` · `t2twp` |
| Simplified ↔ Traditional | `s2t` · `t2s` · `t2tw` · `tw2t` |
| Hong Kong | `s2hk` · `hk2s` · `t2hk` · `hk2t` · `hk2tw` · `tw2hk` |
| Japanese kanji | `t2jp` (Kyūjitai → Shinjitai) · `jp2t` |
| English spelling | `us2gb` (color → colour) · `gb2us` |

### Request / response

```json
POST /tools/v1/convert
{ "text": "这款软件支持视频下载", "mode": "s2twp" }

200 OK  (PAYMENT-RESPONSE header carries the on-chain receipt)
{
  "text": "這款軟體支持影片下載",
  "mode": "s2twp",
  "chars_in": 10,
  "changed": true,
  "term_changes": [
    { "from": "軟件", "to": "軟體", "count": 1, "source": "opencc" },
    { "from": "視頻", "to": "影片", "count": 1, "source": "opencc" }
  ]
}
```

### Payment (x402 v2)
1. Call without payment → `HTTP 402` with a base64 `PAYMENT-REQUIRED` header (scheme `exact`, network `eip155:8453`, USDC, payTo `0x485A1D8351856c93FA7F42c5da9666B1382f5395`).
2. Sign the USDC `TransferWithAuthorization` and resend with `PAYMENT-SIGNATURE`.
3. Invalid input is rejected **before** any charge. A delivered payment re-sent within 10 minutes returns the same result at no charge.

Examples: [`examples/js/convert.mjs`](examples/js/convert.mjs) · [`examples/curl`](examples/curl/README.md)

### MCP

```json
{ "mcpServers": { "elh-agent-tools": { "type": "http", "url": "https://api.easylifehub.net/tools/mcp" } } }
```

Tools: `convert_text` (paid; x402 MCP transport, payment in `_meta["x402/payment"]`), `convert_text_demo` (free), `report_conversion_issue` (free), `get_pricing`.

### Accuracy improves over time
Anyone can report a wrong conversion for free (`POST /tools/v1/feedback`). A fix confirmed by 3 independent reports that still passes the full regression suite is applied automatically; conflicting fixes go to human review, and every learned fix can be reverted. Upstream dictionaries are checked weekly and adopted only after the tests pass. Learned fixes: https://api.easylifehub.net/tools/v1/learned

### Privacy
Text sent for conversion is processed in memory and never stored. Dictionaries: [OpenCC](https://github.com/BYVoid/OpenCC) (Apache-2.0), [VarCon](http://wordlist.aspell.net/), and an ELH Taiwan-term supplement.

---

## 中文

一次轉換字形與地區用語，並列出所有替換過的詞：**簡體、繁體、台灣、香港中文互轉**、**日文新字體漢字**、**美式／英式英文拼寫**。用 x402（Base 鏈 USDC）按次付費，免帳號、免金鑰。

- 價格：2,000 字以內 0.002 USDC；2,001～20,000 字 0.005 USDC；所有模式同價。
- 免費試用：每次 300 字、每天 20 次（`/tools/v1/demo` 或官網）。
- 技術文件：https://api.easylifehub.net/tools/docs
- 用瀏覽器錢包付款：https://api.easylifehub.net/tools/pay
- 遠端 MCP：`https://api.easylifehub.net/tools/mcp`
- 回報轉錯（免費）：同一修正 3 個不同來源回報、通過回歸測試就自動生效。
- 輸入有誤在收費前就擋下；送來轉換的文字不保存。
- 客服：support@easylifehub.net

由台灣 ELH — EasyLifeHub（天野手創工作室）提供。

License: examples MIT. The hosted service is operated by ELH; see https://api.easylifehub.net/tools/terms
