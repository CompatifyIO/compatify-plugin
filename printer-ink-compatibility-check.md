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

Runs on your server with Node 18 or later. `inkFor` takes the cartridges you sell and keeps the ones confirmed to work.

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
  if (response.status === 404) return { answer: "unknown", source: null };
  if (!response.ok) throw new Error(`Compatify returned ${response.status}`);
  const data = await response.json();

  const sure = (data.confidence ?? 0) >= 0.7 && !data.under_review;
  if (typeof data.compatible !== "boolean" || !sure) return { answer: "unknown", source: null };
  return { answer: data.compatible ? "yes" : "no", source: data.source_name ?? null };
}

async function inkFor(printer, cartridges) {
  const works = [];
  for (const cartridge of cartridges) {
    const { answer, source } = await check(cartridge, printer);
    if (answer === "yes") works.push({ cartridge, source });
  }
  return works;
}

console.log(await inkFor("HP DeskJet 2755e", ["HP 67XL", "Epson 522 ink bottle"]));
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
        return {"answer": "unknown", "source": None}
    response.raise_for_status()
    data = response.json()

    sure = (data.get("confidence") or 0) >= 0.7 and not data.get("under_review")
    if data.get("compatible") is None or not sure:
        return {"answer": "unknown", "source": None}
    return {"answer": "yes" if data["compatible"] else "no", "source": data.get("source_name")}

def ink_for(printer, cartridges):
    works = []
    for cartridge in cartridges:
        result = check(cartridge, printer)
        if result["answer"] == "yes":
            works.append({"cartridge": cartridge, "source": result["source"]})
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

## Links

- [How to check if an accessory works with a device in your app](check-accessory-compatibility.md)
- [Check if a phone case fits a phone](phone-case-compatibility-check.md)
- [Check if a charger works with a phone](charger-compatibility-check.md)
- [Add a compatibility check to your AI shopping assistant](shopping-assistant-compatibility-check.md)
- [Full API docs](https://compatify.io/docs)
- [Terms of Data Use](https://compatify.io/terms)
- Questions: hello@compatify.io
