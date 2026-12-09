# ELH Agent Tools — 簡轉繁（台灣用語）API for AI agents

**English** · [中文](#中文)

Convert Simplified Chinese to Traditional Chinese **with Taiwan vocabulary** — 软件→軟體, 视频→影片, 智能手机→智慧型手機, 方便面→泡麵 — and get the list of vocabulary changes. Built for AI agents: pay per call with [x402](https://x402.org) (USDC on Base). No sign-up, no API key.

| | |
|---|---|
| Website | https://api.easylifehub.net/tools/ |
| REST | `POST https://api.easylifehub.net/tools/v1/zh-tw/convert` |
| Remote MCP | `https://api.easylifehub.net/tools/mcp` (Streamable HTTP) |
| OpenAPI | https://api.easylifehub.net/tools/openapi.json |
| Price | 0.002 USDC up to 2,000 characters · 0.005 USDC up to 20,000 |
| Free demo | `POST /tools/v1/zh-tw/demo` — 300 characters, 20/day |
| Pay in a browser wallet | https://api.easylifehub.net/tools/pay |
| Status | https://api.easylifehub.net/tools/v1/status |

### Request / response

```json
POST /tools/v1/zh-tw/convert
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

Modes: `s2twp` (default, Simplified → Traditional + Taiwan terms), `s2tw` (characters only), `t2twp` (Traditional text containing mainland terms → Taiwan terms).

### How payment works (x402 v2)
1. Call without payment → `HTTP 402` with a base64 `PAYMENT-REQUIRED` header (scheme `exact`, network `eip155:8453`, USDC `0x8335…2913`, payTo `0x485A1D8351856c93FA7F42c5da9666B1382f5395`).
2. Sign the USDC `TransferWithAuthorization` and resend with `PAYMENT-SIGNATURE`.
3. Invalid input (empty, too long, bad mode) is rejected **before** any charge. A delivered payment re-sent within 10 minutes returns the same result without a new charge.

Examples: [`examples/js/convert.mjs`](examples/js/convert.mjs) · [`examples/curl`](examples/curl/README.md)

### MCP

```json
{ "mcpServers": { "elh-agent-tools": { "type": "http", "url": "https://api.easylifehub.net/tools/mcp" } } }
```

Tools: `zh_tw_convert` (paid; x402 MCP transport, payment in `_meta["x402/payment"]`), `zh_tw_convert_demo` (free), `get_pricing`.

### Privacy
Submitted text is processed in memory and never stored. Dictionary: [OpenCC](https://github.com/BYVoid/OpenCC) (Apache-2.0) plus an ELH Taiwan-term supplement.

---

## 中文

把簡體中文轉成繁體，**連用語一起換成台灣說法**（软件→軟體、视频→影片、智能手机→智慧型手機、方便面→泡麵），並列出換了哪些詞。給 AI 代理人用：每次用 x402（Base 鏈 USDC）付款，免註冊、免金鑰。

- 價格：2,000 字以內 0.002 USDC；2,001～20,000 字 0.005 USDC。
- 免費試用：每次 300 字、每天 20 次（`/tools/v1/zh-tw/demo` 或官網）。
- 用瀏覽器錢包付款：https://api.easylifehub.net/tools/pay
- 遠端 MCP：`https://api.easylifehub.net/tools/mcp`
- 輸入有誤在收費前就擋下；送來的文字不保存。
- 客服：support@easylifehub.net（已扣款未拿到結果，附交易編號申請補發或退款）

由台灣 ELH — EasyLifeHub（天野手創工作室）提供。

License: examples MIT. The hosted service is operated by ELH; see https://api.easylifehub.net/tools/terms
