# Charger compatibility API: check if a charger works with a phone

Check a charger against the exact phone before you recommend it or sell it. Send both names to the [Compatify](https://compatify.io) API. You get back yes, no or unknown, with the charging speed when it's known and the source it was checked against.

## Real answers

| Charger | Phone | Answer | Good to know |
| --- | --- | --- | --- |
| Samsung 45W Power Adapter EP-T4510 | iPhone 17 Pro | yes | Full speed, up to 40W |
| ESR HaloLock 15W Car Mount | iPhone 17 Pro | yes | Charges at 15W. The phone can take 25W without a cable |
| Apple 40W Dynamic Power Adapter | Galaxy S25 | yes | Charges, but full speed isn't promised |

These are Compatify's answers on December 31, 2026.

## Before you start

1. Get an API key at https://compatify.io/signup
2. Save it on your server as `COMPATIFY_API_KEY`. Never put it in a web page or a mobile app.

## JavaScript

Runs on your server with Node 20 or later. `sortChargers` puts the chargers you sell into three groups.

```bash
npm install @compatify/sdk
```

```js
import { Compatify } from "@compatify/sdk";

const compatify = new Compatify();

async function sortChargers(phone, chargers) {
  const groups = { yes: [], no: [], unknown: [] };
  for (const charger of chargers) {
    const { answer, note, source } = await compatify.check({ accessory: charger, device: phone });
    groups[answer].push({ charger, note, source });
  }
  return groups;
}

const chargers = ["Samsung 45W Power Adapter EP-T4510", "ESR HaloLock 15W Car Mount"];
console.log(await sortChargers("iPhone 17 Pro", chargers));
```

## Python

```bash
pip install compatify-sdk
```

```python
from compatify_sdk import Compatify

compatify = Compatify()

def sort_chargers(phone, chargers):
    groups = {"yes": [], "no": [], "unknown": []}
    for charger in chargers:
        result = compatify.check(accessory=charger, device=phone)
        groups[result.answer].append({"charger": charger, "note": result.note, "source": result.source})
    return groups

chargers = ["Samsung 45W Power Adapter EP-T4510", "ESR HaloLock 15W Car Mount"]
print(sort_chargers("iPhone 17 Pro", chargers))
```

Recommend the "yes" group and show the note, because a yes can still be slow. Leave out the "no" group. If you show the "unknown" group, say those couldn't be confirmed.

## Good to know

- **Use the model number.** Brands sell several chargers with the same wattage. "Samsung 45W Power Adapter EP-T4510" is one product. "Samsung 45W" could be more than one.
- **Works isn't the same as fastest.** A charger can work without reaching the phone's top speed. Only promise a speed when the note gives one.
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
- [Check printer ink compatibility](printer-ink-compatibility-check.md)
- [Add a compatibility check to your AI shopping assistant](shopping-assistant-compatibility-check.md)
- [Full API docs](https://compatify.io/docs)
- [Terms of Data Use](https://compatify.io/terms)
- Questions: hello@compatify.io
