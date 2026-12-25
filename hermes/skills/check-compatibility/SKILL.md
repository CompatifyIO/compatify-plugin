---
name: check-compatibility
description: Checks whether an accessory works with a specific device, using Compatify. Use when someone asks if a charger, cable, case, screen protector, watch band, dock, SSD, ink cartridge, filter, coffee pod, mount or PC part works with a device they name, or asks which accessories work with that device.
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
