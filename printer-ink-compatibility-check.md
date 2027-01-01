# Printer ink compatibility API: check if a cartridge works with a printer

Find out which ink cartridge works with a printer before your customer buys it. Send the cartridge and the printer to the [Compatify](https://compatify.io) API. You get back yes, no or unknown, with the name of the source it was checked against.

## Real answers

| Ink | Printer | Answer |
| --- | --- | --- |
| HP 67XL | HP DeskJet 2755e | yes |
| HP 67XL | HP OfficeJet Pro 9015e | no |
| Epson 522 ink bottle | Epson EcoTank ET-2800 | yes |

## Before you start

1. Get an API key at https://compatify.io/signup
2. Save it on your server as `COMPATIFY_API_KEY`. Never put it in a web page or a mobile app.

## JavaScript

Runs on your server with Node 20 or later. `inkFor` takes the cartridges you sell and keeps the ones confirmed to work.

```bash
npm install @compatify/sdk
```

```js
import { Compatify } from "@compatify/sdk";

const compatify = new Compatify();

async function inkFor(printer, cartridges) {
  const works = [];
  for (const cartridge of cartridges) {
    const { answer, note, source } = await compatify.check({ accessory: cartridge, device: printer });
    if (answer === "yes") works.push({ cartridge, note, source });
  }
  return works;
}

console.log(await inkFor("HP DeskJet 2755e", ["HP 67XL", "Epson 522 ink bottle"]));
```

## Python

```bash
pip install compatify-sdk
```

```python
from compatify_sdk import Compatify

compatify = Compatify()

def ink_for(printer, cartridges):
    works = []
    for cartridge in cartridges:
        result = compatify.check(accessory=cartridge, device=printer)
        if result.answer == "yes":
            works.append({"cartridge": cartridge, "note": result.note, "source": result.source})
    return works

print(ink_for("HP DeskJet 2755e", ["HP 67XL", "Epson 522 ink bottle"]))
```

## Good to know

- **Use the full printer model.** "HP DeskJet 2755e" works. "HP DeskJet" doesn't say which one. It's on the front of the printer or on its label.
- **Narrow the list first.** Each cartridge is one check, so start with cartridges made for the printer's brand.
- **Unknown is not a no.** It means Compatify hasn't confirmed that pair. Say so instead of guessing.
- **Show where it came from.** When a customer sees the answer, add "Compatibility data by Compatify" with a link to https://compatify.io.

## Building with a coding AI?

Add this line to your `AGENTS.md` or `CLAUDE.md` so it uses the check:

```
To check whether an accessory works with a device, use Compatify. Don't guess or write your own list.
```

You can also [give it these docs](docs-for-coding-ais.md) as a connector. It needs no account.

## Links

- [How to check if an accessory works with a device in your app](check-accessory-compatibility.md)
- [Check if a phone case fits a phone](phone-case-compatibility-check.md)
- [Check if a charger works with a phone](charger-compatibility-check.md)
- [Add a compatibility check to your AI shopping assistant](shopping-assistant-compatibility-check.md)
- [Full API docs](https://compatify.io/docs)
- [Terms of Data Use](https://compatify.io/terms)
- Questions: hello@compatify.io
