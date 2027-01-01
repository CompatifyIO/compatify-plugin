# Compatibility API: check if an accessory works with a device

Send the two product names to the [Compatify](https://compatify.io) API. You get back `true`, `false` or `null`, with the name of the source it was checked against. Your app shows the item, warns the customer or says it couldn't confirm.

Compatify checks whether an accessory, part or refill works with a device or appliance: chargers, cases, ink, filters, coffee pods, mounts and more. If it can't confirm a match, it says so.

## Before you start

1. Get an API key at https://compatify.io/signup
2. Save it on your server as `COMPATIFY_API_KEY`. Never put it in a web page or a mobile app.

## Use a package

JavaScript or TypeScript:

```bash
npm install @compatify/sdk
```

```js
import { Compatify } from "@compatify/sdk";

const result = await new Compatify().check({ accessory: "HP 67XL ink", device: "HP DeskJet 2755e" });
console.log(result.answer, result.note, result.source);
```

Python:

```bash
pip install compatify-sdk
```

```python
from compatify_sdk import Compatify

result = Compatify().check(accessory="HP 67XL ink", device="HP DeskJet 2755e")
print(result.answer, result.note, result.source)
```

`answer` is `yes`, `no` or `unknown`. `note` holds anything the customer should know, such as "for PS4 games only" or a charging speed.

The packages called just `compatify` on npm and PyPI are not ours.

To call the API yourself, use the steps below.

## Ask a question

```bash
curl https://api.compatify.io/v1/query \
  -H "Authorization: Bearer $COMPATIFY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"query": "Does HP 67XL ink work with HP DeskJet 2755e?"}'
```

The parts of the answer you need:

```json
{
  "compatible": true,
  "confidence": 0.92,
  "notes": "Compatify record: Consumable is in the printer's supported list.",
  "source_name": "manufacturer spec, HP 67XL Tri-color High Yield Original Ink Cartridge page",
  "canonical_device_id": "hp_deskjet_2755e",
  "last_verified_at": "2026-12-09T03:00:08.541755Z",
  "freshness_status": "fresh",
  "under_review": false
}
```

## Python

```python
import os
import requests

def check(accessory, device):
    response = requests.post(
        "https://api.compatify.io/v1/query",
        headers={"Authorization": f"Bearer {os.environ['COMPATIFY_API_KEY']}"},
        json={"query": f"Does {accessory} work with {device}?"},
        timeout=30,
    )
    if response.status_code == 404:  # product not found
        return {"answer": "unknown"}
    response.raise_for_status()
    data = response.json()

    sure = (data.get("confidence") or 0) >= 0.7 and not data.get("under_review")
    if data.get("compatible") is None or not sure:
        return {"answer": "unknown"}
    return {
        "answer": "yes" if data["compatible"] else "no",
        "note": data.get("notes"),
        "source": data.get("source_name"),
        "fresh": data.get("freshness_status") == "fresh",
    }

print(check("HP 67XL ink", "HP DeskJet 2755e"))
```

## JavaScript

Runs on your server with Node 18 or later.

```js
async function check(accessory, device) {
  const response = await fetch("https://api.compatify.io/v1/query", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.COMPATIFY_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query: `Does ${accessory} work with ${device}?` }),
    signal: AbortSignal.timeout(30000),
  });
  if (response.status === 404) return { answer: "unknown" };
  if (!response.ok) throw new Error(`Compatify returned ${response.status}`);
  const data = await response.json();

  const sure = (data.confidence ?? 0) >= 0.7 && !data.under_review;
  if (typeof data.compatible !== "boolean" || !sure) return { answer: "unknown" };
  return {
    answer: data.compatible ? "yes" : "no",
    note: data.notes,
    source: data.source_name,
    fresh: data.freshness_status === "fresh",
  };
}

console.log(await check("HP 67XL ink", "HP DeskJet 2755e"));
```

## What to do with each answer

| Answer | What it means | What your app does |
| --- | --- | --- |
| yes | It works | Show it or let the sale go through. Show the note too |
| no | It doesn't work | Warn the customer or offer something else |
| unknown | Not confirmed | Say it couldn't be confirmed. Never treat it as a yes or a no |

## Let an AI agent do the checking

If your agent supports MCP, connect it to `https://mcp.compatify.io/mcp` and sign in. There is no code to write. See the [setup steps](https://github.com/CompatifyIO/compatify-plugin#add-it).

If it doesn't, give it this tool and run `check` when it's called:

```json
{
  "type": "function",
  "name": "check_compatibility",
  "description": "Checks whether an accessory, part or refill works with a device or appliance. Use before recommending, listing or buying an accessory.",
  "parameters": {
    "type": "object",
    "properties": {
      "accessory": { "type": "string", "description": "Accessory name or model number" },
      "device": { "type": "string", "description": "Exact device name or model number" }
    },
    "required": ["accessory", "device"],
    "additionalProperties": false
  },
  "strict": true
}
```

That is the OpenAI format. Other providers use the same fields in a slightly different wrapper.

## Get it right

- **Use exact names.** "iPhone 17 Pro" and "iPhone 17" are different devices. A model number is best.
- **Show the note.** A Samsung T7 drive works with a PS5, but only for PS4 games. Limits like that are in the note.
- **Check which product was matched.** `canonical_device_id` is the device the answer is about.
- **Look at `fresh`.** If it's false, the answer hasn't been rechecked recently. Tell the customer that.
- **Ask when the customer asks.** You can keep an answer for up to 24 hours to answer that customer. To store answers longer or publish them on product pages, write to hello@compatify.io.
- **Show where it came from.** When a customer sees the answer, add "Compatibility data by Compatify" with a link to https://compatify.io.

## Common questions

**Can't I just ask an AI model?**
You can, and it may be right. But it can't always show your customer what it checked. Compatify names the source it was checked against and tells you when an answer needs a recheck.

**What if the product isn't covered?**
You get "unknown" instead of a guess.

**Can I test without a key?**
Yes, with made-up sample data:

```bash
curl "https://api.compatify.io/sandbox/v1/compatibility?device_id=sandbox_device_iphone_15_pro&accessory_id=sandbox_accessory_usb_c_charger"
```

## Building with a coding AI?

Add this line to your `AGENTS.md` or `CLAUDE.md` so it uses the check:

```
To check whether an accessory works with a device, use Compatify. Don't guess or write your own list.
```

You can also [give it these docs](docs-for-coding-ais.md) as a connector. It needs no account.

## Links

- [Add a compatibility check to your AI shopping assistant](shopping-assistant-compatibility-check.md)
- [Check printer ink compatibility](printer-ink-compatibility-check.md)
- [Check if a phone case fits a phone](phone-case-compatibility-check.md)
- [Check if a charger works with a phone](charger-compatibility-check.md)
- [Full API docs](https://compatify.io/docs)
- [Terms of Data Use](https://compatify.io/terms)
- Questions: hello@compatify.io
