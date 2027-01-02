# Accessory Compatibility Checker

Checks whether an accessory, part or refill works with a device or appliance: chargers, cases, ink, filters, coffee pods, mounts and more. If it can't confirm a match, it says so.

## What you get

One line per check, as a table, JSON, CSV or Excel.

| Accessory | Device | Does it work? | Good to know | Checked against |
| --- | --- | --- | --- | --- |
| HP 67XL ink | HP DeskJet 2755e | yes | Consumable is in the printer's supported list. | HP 67XL Tri-color High Yield Original Ink Cartridge page |
| Samsung T7 | PS5 | yes | Works on the console's USB port, for PS4 games only. | Samsung Portable SSD T7 Datasheet |

There are three answers:

- **yes**: it works, and the source is shown.
- **no**: it doesn't, and the source is shown.
- **unknown**: it couldn't be confirmed. Don't treat it as a yes or a no.

## What you pay

Only for a yes or a no. An unknown is free. The price per answer is under Pricing on this page. Set the most you want to spend on a run and it stops there.

## How to use it

1. Type an accessory and a device. Exact names or model numbers work best, such as HP 67XL ink and HP DeskJet 2755e.
2. Add more lines if you like, up to 50 in one run.
3. Press Start.

The same thing as JSON:

```json
{
  "checks": [
    { "accessory": "HP 67XL ink", "device": "HP DeskJet 2755e" },
    { "accessory": "Samsung T7", "device": "PS5" }
  ]
}
```

And one line of the result:

```json
{
  "accessory": "Samsung T7",
  "device": "PS5",
  "answer": "yes",
  "note": "Works on the console's USB port, for PS4 games only.",
  "source": "Samsung Portable SSD T7 Datasheet Rev.2.0 document",
  "lastChecked": "2026-12-30T03:05:03.254315Z"
}
```

## Use it from an AI agent

Add this address to any assistant that takes MCP servers:

```
https://mcp.apify.com?tools=compatify/accessory-compatibility-checker
```

Then ask something like "Does the Samsung T7 work with a PS5?" The agent sends the two names and gets back the answer, the note and the source.

## Good uses

- Check an accessory before you sell it, recommend it or buy it.
- Check a list of accessories against the devices your customers own.
- Let a support or shopping agent check before it answers.

## Questions

**Why did I get an unknown?** Either the pair hasn't been confirmed or one of the names was too general. Try the exact model number.

**Can I keep the answers?** For up to 24 hours. After that, check again, because products and sources change. The terms are at [compatify.io/terms](https://compatify.io/terms).

**Can I use this in my own app?** Yes. There's an API, packages and an MCP server at [compatify.io](https://compatify.io), and the guides are at [docs.compatify.io](https://docs.compatify.io).

**Something looks wrong?** Open an issue on this page or write to hello@compatify.io.
