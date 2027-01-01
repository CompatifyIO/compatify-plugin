# Compatify API reference

The calls, the fields that come back and what to do with each error, on one page. The full docs are at https://compatify.io/docs.

Most apps only need the first call. Our packages for [JavaScript](https://www.npmjs.com/package/@compatify/sdk), [Python](https://pypi.org/project/compatify-sdk/), the [Vercel AI SDK](https://www.npmjs.com/package/@compatify/ai-sdk) and [LangChain](https://pypi.org/project/langchain-compatify/) make it for you.

## Before you start

- The address is `https://api.compatify.io`.
- Get an API key at https://compatify.io/signup and send it as `Authorization: Bearer YOUR_KEY`.
- Keep the key on your server as `COMPATIFY_API_KEY`. Never put it in a web page or a mobile app.
- No account? An agent with a wallet can [pay per check with x402](x402-compatibility-check.md).

## Check one accessory with one device

`POST /v1/query` takes a question with both product names in it. Use exact names or model numbers.

```bash
curl https://api.compatify.io/v1/query \
  -H "Authorization: Bearer $COMPATIFY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"query": "Does HP 67XL ink work with HP DeskJet 2755e?"}'
```

These are the fields to read:

| Field | What it holds |
| --- | --- |
| `compatible` | `true`, `false` or `null`. Null means it couldn't be confirmed |
| `confidence` | A number from 0 to 1 |
| `notes` | Limits the customer should know, such as "for PS4 games only". Can be null |
| `source_name` | What the answer was checked against |
| `canonical_device_id` | The ID of the device the answer is about |
| `last_verified_at` | When it was last checked |
| `freshness_status` | `fresh`, `stale` or `never_verified` |
| `under_review` | `true` while the record is being checked again |

Show "couldn't confirm" when `compatible` is null, `confidence` is under 0.7, `under_review` is true or the status is 404. None of those is a no.

## List accessories that work with a device

`GET /v1/compatible-accessories` lists up to 20 confirmed accessories for one device, best first.

```bash
curl "https://api.compatify.io/v1/compatible-accessories?device_id=samsung_galaxy_s24&category=wall_chargers" \
  -H "Authorization: Bearer $COMPATIFY_API_KEY"
```

`device_id` is the `canonical_device_id` from a check. `GET /v1/resolve?q=Galaxy+S24` also turns a name into an ID. Leave out `category` to see every kind of accessory.

## Any other language or framework

There's no package for PHP, Ruby, Go, Java, C# (.NET), Rust or Swift yet. Send the `POST /v1/query` call with any HTTP library.

If your agent framework has no guide of its own, such as Google ADK, Semantic Kernel or Microsoft Agent Framework, do one of these:

- Connect it to the MCP server at `https://mcp.compatify.io/mcp`.
- Put the call in a function tool named `check_compatibility` with two inputs, `accessory` and `device`. Return `answer`, `note` and `source`.

## Errors

| Status | Error | What to do |
| --- | --- | --- |
| 400 | `validation_error` | Fix the request before you send it again |
| 401 | `invalid_api_key` | Check the key. Sending the same one again won't help |
| 403 | A test key | Use your live key. It starts with `sk_live_` |
| 402 | `payment_required` | Add a key, or pay with x402 |
| 404 | `device_not_found` or `accessory_not_found` | The product isn't on file. Show "couldn't confirm" |
| 429 | A limit was reached | Wait the number of seconds in the `Retry-After` header, then try again |
| 503 | `check_unavailable` or `service_unavailable` | Try again later, with a longer wait each time. It doesn't mean the product isn't on file |

If a check fails, let the page or the chat carry on without it and say it couldn't be confirmed. Never show a failed check as a yes or a no.

## When a customer sees the answer

- Show the note and the source with it.
- Add "Compatibility data by Compatify" with a link to https://compatify.io.
- You can keep an answer for up to 24 hours for the customer who asked. To store answers longer or publish them, write to hello@compatify.io.

## Test without a key

The sandbox returns made-up sample data:

```bash
curl "https://api.compatify.io/sandbox/v1/compatibility?device_id=sandbox_device_iphone_15_pro&accessory_id=sandbox_accessory_usb_c_charger"
```

## Let an AI assistant check products itself

Connect it to `https://mcp.compatify.io/mcp` and sign in. There's no code to write. See [how to add it](https://github.com/CompatifyIO/compatify-plugin#add-it).

## Links

- [Full code in JavaScript and Python](check-accessory-compatibility.md)
- [Give your coding AI these docs](docs-for-coding-ais.md)
- [Terms of Data Use](https://compatify.io/terms)
- Questions: hello@compatify.io
