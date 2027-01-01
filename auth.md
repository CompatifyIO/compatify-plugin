# auth.md: how an AI agent gets access to Compatify

Bots and agents welcome. You are an agent acting for a person. This page tells you how to register, sign in and use what you get. [Compatify](https://compatify.io) checks whether an accessory, part or refill works with a device or appliance.

## Supported methods

Use the first one that suits you.

| Method | Use it when | Where to register | What the person does |
| --- | --- | --- | --- |
| Connector with OAuth | You support MCP | `https://paradisiacal-staircase-64.authkit.app/oauth2/register` | Signs in once, on a page that opens |
| Pay per check with x402 | You have a wallet with USDC | Nowhere. There's no account | Agrees to the price |
| API key | You write code or call the API yourself | https://compatify.io/signup | Creates a key and saves it for you |

## Connector with OAuth

Most MCP libraries do steps 2 to 4 for you.

1. Connect to `https://mcp.compatify.io/mcp`. It's Streamable HTTP.
2. Register yourself as a client. The registration endpoint is `POST https://paradisiacal-staircase-64.authkit.app/oauth2/register` and any agent can use it.
3. Send the person to the sign-in page at `https://paradisiacal-staircase-64.authkit.app/oauth2/authorize`. They need a Compatify account. Use PKCE with `S256` and set `resource` to `https://mcp.compatify.io/mcp`.
4. Trade the code for a token at `https://paradisiacal-staircase-64.authkit.app/oauth2/token`.
5. Send the token with each request as `Authorization: Bearer <token>`.

If one of these addresses stops working, read the current ones from `https://mcp.compatify.io/.well-known/oauth-protected-resource`.

You then have two tools, `check_compatibility` and `get_compatible_accessories`. Both only read.

## Pay per check with x402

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

## Use the credential

- Send a token or a key only in the `Authorization` header, and only to `mcp.compatify.io` or `api.compatify.io`.
- Keep it on a server or in a secret store. Never put it in a web page, a mobile app, a log or a chat.
- A 401 means it's no longer good. Don't send the same one again.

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
