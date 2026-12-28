# Compatify for OpenClaw

Checks whether an accessory, part or refill works with a device or appliance: chargers, cases, ink, filters, coffee pods, mounts and more. If it can't confirm a match, it says so.

## Install

```bash
openclaw plugins install @compatify/openclaw-plugin
```

## Add your key

1. Get an API key at https://compatify.io/signup
2. Save it in `~/.openclaw/.env`:

   ```bash
   COMPATIFY_API_KEY=your-key
   ```

3. Restart the gateway:

   ```bash
   openclaw gateway restart
   ```

You can also paste the key in the plugin's settings.

## Try asking

- Does HP 67XL ink work in an HP DeskJet 2755e?
- Does a DualSense controller work with an Xbox Series X?
- Does an iPhone 16 Pro case work on an iPhone 17 Pro?

## What you get back

One tool, `compatify_check`. It takes one accessory and one device.

| Answer | Meaning |
| --- | --- |
| `yes` | It works. The source is named. |
| `no` | It doesn't work. The source is named. |
| `unknown` | It couldn't be confirmed. This is not a no. |

## What gets sent

The accessory name and the device name go to `api.compatify.io` with your key. Nothing else is sent, and the plugin doesn't read or change your files.

## Links

- [Docs](https://compatify.io/docs)
- [Terms of Data Use](https://compatify.io/terms)
- [Privacy](https://compatify.io/privacy)
- Questions: hello@compatify.io
