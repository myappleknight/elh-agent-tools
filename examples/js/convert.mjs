// Pay-per-call conversion with x402 (USDC on Base).
// npm i @x402/fetch @x402/evm viem
// PAYER_KEY=0x... node convert.mjs "这款软件支持视频下载"
import { wrapFetchWithPayment, x402Client } from '@x402/fetch';
import { registerExactEvmScheme } from '@x402/evm/exact/client';
import { privateKeyToAccount } from 'viem/accounts';

const client = new x402Client();
registerExactEvmScheme(client, { signer: privateKeyToAccount(process.env.PAYER_KEY) });
const pay = wrapFetchWithPayment(fetch, client);

const r = await pay('https://api.easylifehub.net/tools/v1/zh-tw/convert', {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ text: process.argv[2] || '这款软件支持视频下载', mode: 's2twp' }),
});
const j = await r.json();
console.log(j.text);
console.table(j.term_changes);
