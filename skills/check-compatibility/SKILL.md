---
name: check-compatibility
description: "Checks whether an accessory, part or refill works with a device or appliance: chargers, cases, ink, filters, coffee pods, mounts and more. If it can't confirm a match, it says so. Use when someone asks if something works with a product they name, or asks what works with that product. Uses Compatify."
---

# Check compatibility

Compatify answers one question: does this accessory work with this device? Each answer comes with a verdict, a confidence score and the name of the source it was checked against.

## Tools

- `check_compatibility` checks one accessory with one device.
- `get_compatible_accessories` lists accessories that work with one device. Pass a category or accessory type when the person wants one kind of product.

## Steps

1. Get the exact names. "iPhone 17 Pro" and "iPhone 17" are different devices. A model number is better than a nickname. If the person was vague and it matters, ask which model.
2. Check the pair. For several accessories, check each one.
3. Give the answer in plain words. Say yes or no first, then any condition, then the source by name.

## Without the tools: the HTTP API

Use `https://api.compatify.io` when the agent can't connect to the MCP server. It takes a Compatify API key as `Authorization: Bearer <key>` (get one at https://compatify.io/signup), or no key and an x402 wallet that pays per answer in USDC on Base.

Ask in plain language when you have product names:

```bash
curl -X POST https://api.compatify.io/v1/query \
  -H "Content-Type: application/json" \
  -d '{"query": "Does the Spigen Liquid Air S24 case fit the Samsung Galaxy S24?"}'
```

Other paid routes take the canonical ids an earlier answer returned:

- `POST /v1/compatibility` with `device_id` and `accessory_id`
- `GET /v1/compatible-accessories` with `device_id`, and `category` to narrow it
- `GET /v1/printer-compatibility` with `printer_id` and `cartridge_id`
- `GET /v1/compatible-cartridges` with `printer_id`
- `GET /v1/pc-compatibility` with `component_a_id` and `component_b_id`

Without a key, each of these answers `402 Payment Required` with the price and the payment terms. Pay with an x402 v2 client and resend the same request with the `PAYMENT-SIGNATURE` header. Current prices are at `GET https://api.compatify.io/v1/pricing`, which is free. Check the quoted price against the user's spending limit before paying. You are charged only when `compatible` is `true` or `false`, or a list has at least one result. A `200` with no `PAYMENT-RESPONSE` header means nothing was taken, and the same signed payment can be sent again until it expires. A wallet has a daily limit of unanswered `/v1/query` calls, and each paid answer allows five more; past it that route answers `429 unanswered_limit` with a `Retry-After`, and the other routes still work.

## Reading the answer

- `compatible` true means it works. Mention any limit in the notes.
- `compatible` false means it doesn't.
- `compatible` null means Compatify hasn't confirmed that pair. That is not a no. Tell the person it couldn't be confirmed.
- `device_not_found` means the product isn't in the catalog. An answer for a similar model doesn't apply to it.
- `under_review` true, or a `freshness_status` other than fresh, means the record may be out of date. Say so.

## Examples

- "Does an iPhone 16 Pro case work on an iPhone 17 Pro?"
- "Does HP 67XL ink work in an HP DeskJet 2755e?"
- "Does a DualSense controller work with an Xbox Series X?"

## Setup

The tools come from the Compatify server at `https://mcp.compatify.io/mcp`. It uses Streamable HTTP and OAuth, so the first use opens a page to sign in with a Compatify account. There is no key to paste. If the tools aren't available, add that address as an MCP server.

Use of the answers is covered by the Terms of Data Use at https://compatify.io/terms.
