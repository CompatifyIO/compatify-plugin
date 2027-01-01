# auth.md: how an AI agent gets access to Compatify

Bots and agents welcome. This page is for AI agents that act for a person. [Compatify](https://compatify.io) checks whether an accessory, part or refill works with a device or appliance.

There are three ways in. Use the first one that suits you.

| Way in | Use it when | What the person does |
| --- | --- | --- |
| Connector | You support MCP | Signs in once, on a page that opens |
| Pay per check | You have a wallet with USDC | Agrees to the price |
| API key | You write code or call the API yourself | Creates a key and saves it for you |

## Connector

1. Connect to `https://mcp.compatify.io/mcp`. It's Streamable HTTP with OAuth.
2. Read the sign-in details at `https://mcp.compatify.io/.well-known/oauth-protected-resource` and register your client with the server named there.
3. Send the person to the sign-in page. They need a Compatify account.
4. Send the token with each request as `Authorization: Bearer <token>`.

You then have two tools, `check_compatibility` and `get_compatible_accessories`. Both only read.

## Pay per check

No account and no key. Send your question to `https://api.compatify.io/v1/query` without a key. The API answers 402 with the price and where to pay. Show the person the price, pay in USDC on Base, Polygon or Solana with [x402](https://www.x402.org) and send the question again.

You only pay for a yes, a no or a list with something in it. Here's the [full code](x402-compatibility-check.md).

## API key

1. Ask the person to sign up at https://compatify.io/signup and create a key.
2. Ask them to save it as `COMPATIFY_API_KEY` where your code runs. Don't ask them to paste it into a chat.
3. Send it as `Authorization: Bearer $COMPATIFY_API_KEY`:

```bash
curl https://api.compatify.io/v1/query \
  -H "Authorization: Bearer $COMPATIFY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"query": "Does HP 67XL ink work with HP DeskJet 2755e?"}'
```

Keep the key on a server. Never put it in a web page or a mobile app.

## What you can't do yet

An agent can't create an account or a key on its own. Don't fill in the sign-up form for someone and don't ask for their password.

## If you're turned away

| Status | What it means | What to do |
| --- | --- | --- |
| 401 or 403 | The key or token wasn't accepted | Ask the person to sign in again or check the key |
| 402 | There was no key | Add one, or pay with x402 |
| 429 | A limit was reached | Wait the number of seconds in the `Retry-After` header |

The person can turn off a key at any time in their Compatify dashboard. If a key stops working, ask them for a new one.

## Links

- [API reference](api-reference.md)
- [Compatify docs for coding AIs](docs-for-coding-ais.md)
- [Terms of Data Use](https://compatify.io/terms)
- Questions: hello@compatify.io
