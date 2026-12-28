# Charger compatibility API: check if a charger works with a phone

Check a charger against the exact phone before you recommend it or sell it. Send both names to the [Compatify](https://compatify.io) API. You get back yes, no or unknown, with the name of the source it was checked against.

## Real answers

| Charger | Phone | Answer |
| --- | --- | --- |
| Samsung 45W Power Adapter EP-T4510 | iPhone 17 Pro | yes |
| Anker Nano 45W A121D | iPhone 17 Pro | yes |
| Apple MagSafe Charger | iPhone 16 | yes |

## Before you start

1. Get an API key at https://compatify.io/signup
2. Save it on your server as `COMPATIFY_API_KEY`. Never put it in a web page or a mobile app.

## JavaScript

Runs on your server with Node 18 or later. `sortChargers` puts the chargers you sell into three groups.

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

async function sortChargers(phone, chargers) {
  const groups = { yes: [], no: [], unknown: [] };
  for (const charger of chargers) {
    const { answer, source } = await check(charger, phone);
    groups[answer].push({ charger, source });
  }
  return groups;
}

const chargers = ["Samsung 45W Power Adapter EP-T4510", "Anker Nano 45W A121D"];
console.log(await sortChargers("iPhone 17 Pro", chargers));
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

def sort_chargers(phone, chargers):
    groups = {"yes": [], "no": [], "unknown": []}
    for charger in chargers:
        result = check(charger, phone)
        groups[result["answer"]].append({"charger": charger, "source": result["source"]})
    return groups

chargers = ["Samsung 45W Power Adapter EP-T4510", "Anker Nano 45W A121D"]
print(sort_chargers("iPhone 17 Pro", chargers))
```

Recommend the "yes" group. Leave out the "no" group. If you show the "unknown" group, say those couldn't be confirmed.

## Good to know

- **Use the model number.** Brands sell several chargers with the same wattage. "Anker Nano 45W A121D" is one product. "Anker 45W" could be many.
- **Works isn't the same as fastest.** A charger can work without reaching the phone's top speed, so don't promise a speed from a yes.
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
- [Check printer ink compatibility](printer-ink-compatibility-check.md)
- [Add a compatibility check to your AI shopping assistant](shopping-assistant-compatibility-check.md)
- [Full API docs](https://compatify.io/docs)
- [Terms of Data Use](https://compatify.io/terms)
- Questions: hello@compatify.io
