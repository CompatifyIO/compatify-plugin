# Compatify

Check it works before you sell it, recommend it or buy it.

Compatify tells an AI assistant or app whether an accessory, part or refill works with a device or appliance: chargers, cases, ink, filters, coffee pods, mounts and more. Every answer has a verdict, a confidence score and the name of the source it was checked against. If it can't confirm a match, it says so.

## Try asking

- Does an iPhone 16 Pro case work on an iPhone 17 Pro?
- Does HP 67XL ink work in an HP DeskJet 2755e?
- Does a DualSense controller work with an Xbox Series X?

## Tools

| Tool | What it does |
| --- | --- |
| `check_compatibility` | Checks one accessory with one device |
| `get_compatible_accessories` | Lists accessories that work with one device |

Both tools only read. They don't change anything in your accounts or files.

The plugin also has a skill for adding the same check to an app, store or chatbot.

## What gets sent

The device and accessory names in the question go to Compatify at `mcp.compatify.io` so it can answer. This plugin runs no code on your computer. See the [privacy policy](https://compatify.io/privacy).

If you use the skill that adds the check to your own app, that app sends its questions to the Compatify API at `api.compatify.io` with your own key. For the Vercel AI SDK it can use our npm package, `@compatify/ai-sdk`.

## Links

- [Docs](https://compatify.io/docs)
- [Terms of Data Use](https://compatify.io/terms)
- [Privacy](https://compatify.io/privacy)
- Questions: hello@compatify.io

## License

The files in this repository are under the MIT License. The Compatify service, its data and its answers are not. They are covered by the [Terms of Data Use](https://compatify.io/terms).
