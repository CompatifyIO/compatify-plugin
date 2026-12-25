# Compatify for Hermes Agent

Compatify tells Hermes whether an accessory works with a specific device. Every answer has a verdict, a confidence score and the name of the source it was checked against. When Compatify can't confirm a pair, it says so.

It covers chargers, cables, cases, screen protectors, watch bands, earbuds, docks, SSDs, ink, filters, coffee pods, mounts and PC parts.

## Set up

```
hermes plugins install compatify
hermes plugins enable compatify
hermes mcp login compatify
```

The last command opens a page to sign in with your Compatify account. There is no key to paste.

## Try asking

- Does an iPhone 16 Pro case work on an iPhone 17 Pro?
- Does HP 67XL ink work in an HP DeskJet 2755e?
- Does a DualSense controller work with an Xbox Series X?

## What it does and doesn't do

- It connects to one outside service, `https://mcp.compatify.io/mcp`. The device and accessory names in the question go there so it can answer.
- Both tools only read. They don't change your files or accounts.
- It runs no code, starts no background process and sends no telemetry from your computer.
- Hermes stores the sign-in token. The plugin never sees it.
- The plugin is free. Checks run on your own Compatify account, which has a free allowance and paid usage after that.

## Links

- [Docs](https://compatify.io/docs)
- [Terms of Data Use](https://compatify.io/terms)
- [Privacy](https://compatify.io/privacy)
- Questions: hello@compatify.io
