# Compatify

**Author:** compatify
**Version:** 0.0.1
**Type:** tool
**Source:** https://github.com/CompatifyIO/compatify-plugin/tree/main/dify
**Contact:** hello@compatify.io

Check whether an accessory works with a specific device before you list it, recommend it or buy it. Every confirmed answer names the source it was checked against. When [Compatify](https://compatify.io) can't confirm a pair, it says so.

It covers chargers, cables, cases, screen protectors, watch bands, earbuds, docks, SSDs, ink, filters, coffee pods, mounts and PC parts.

## Set it up

1. Get a Compatify API key at https://compatify.io/signup
2. Install this plugin in Dify
3. Open the plugin, click **Authorize** and paste the key

The plugin needs to reach `api.compatify.io` over HTTPS. It connects to nothing else.

## Use it

Add **Check Compatibility** to an agent or a workflow.

| Input | What to enter |
| --- | --- |
| Accessory | The exact name or model number, such as `HP 67XL ink` |
| Device | The exact name or model number, such as `HP DeskJet 2755e` |

| Output | What it is |
| --- | --- |
| `answer` | `yes`, `no` or `unknown` |
| `source` | The source it was checked against |
| `confidence` | A score from 0 to 1 |
| `last_verified_at` | When it was last checked |
| `checked_recently` | Whether that check was recent |

`unknown` means Compatify hasn't confirmed that pair. Don't treat it as a yes or a no.

This works well in an agent's instructions:

```text
Before you recommend an accessory, check it with Check Compatibility.
Say yes or no first, then name the source.
If the answer is unknown, say it couldn't be confirmed. Don't guess.
```

## Good to know

- Use exact model names. "iPhone 17 Pro" and "iPhone 17" are different devices.
- Checks count toward your Compatify account. See https://compatify.io/pricing
- When a customer sees the answer, add "Compatibility data by Compatify" with a link to https://compatify.io
- Use of the data is covered by the [Terms of Data Use](https://compatify.io/terms)

## Privacy

See [PRIVACY.md](PRIVACY.md).
