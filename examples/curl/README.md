# curl

Free demo (300 characters, 20 per day):

```sh
curl -s -X POST https://api.easylifehub.net/tools/v1/zh-tw/demo \
  -H 'content-type: application/json' -d '{"text":"这款软件支持视频下载"}'
```

Paid endpoint without payment returns HTTP 402 and the payment terms:

```sh
curl -si -X POST https://api.easylifehub.net/tools/v1/zh-tw/convert \
  -H 'content-type: application/json' -d '{"text":"这款软件支持视频下载"}' | grep -i payment-required
```

Decode the header with `base64 -d`, sign the USDC authorization with any x402 v2 client, and resend with `PAYMENT-SIGNATURE`.
