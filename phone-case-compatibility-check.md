# Phone case compatibility API: check if a case fits a phone

Phones that look alike often need different cases. Check the case against the exact phone before your customer pays. Send both names to the [Compatify](https://compatify.io) API. You get back yes, no or unknown, with the name of the source it was checked against.

## Real answers

| Case | Phone | Answer |
| --- | --- | --- |
| Apple Silicone Case for iPhone 17 Pro | iPhone 17 Pro | yes |
| Apple Silicone Case for iPhone 17 Pro | iPhone 17 | no |
| OtterBox Defender Case for iPhone 16 Pro | iPhone 17 Pro | no |

## Before you start

1. Get an API key at https://compatify.io/signup
2. Save it on your server as `COMPATIFY_API_KEY`. Never put it in a web page or a mobile app.

## JavaScript

Runs on your server with Node 18 or later. `caseMessage` gives you a line to show at the add to cart button.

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

async function caseMessage(phoneCase, phone) {
  const { answer, source } = await check(phoneCase, phone);
  if (answer === "yes") return `Fits your ${phone}. Checked against: ${source}`;
  if (answer === "no") return `This case doesn't fit your ${phone}.`;
  return `We couldn't confirm this fits your ${phone}. Check the model before you buy.`;
}

console.log(await caseMessage("Apple Silicone Case for iPhone 17 Pro", "iPhone 17"));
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

def case_message(phone_case, phone):
    result = check(phone_case, phone)
    if result["answer"] == "yes":
        return f"Fits your {phone}. Checked against: {result['source']}"
    if result["answer"] == "no":
        return f"This case doesn't fit your {phone}."
    return f"We couldn't confirm this fits your {phone}. Check the model before you buy."

print(case_message("Apple Silicone Case for iPhone 17 Pro", "iPhone 17"))
```

## Good to know

- **Ask for the exact phone.** "iPhone 17" and "iPhone 17 Pro" are different phones. If a customer only says "my iPhone", ask which one.
- **Use the full case name.** Include the phone it was made for, such as "OtterBox Defender Case for iPhone 16 Pro".
- **Unknown is not a no.** It means Compatify hasn't confirmed that pair. Say so instead of guessing.
- **Show where it came from.** When a customer sees the answer, add "Compatibility data by Compatify" with a link to https://compatify.io.

## Building with a coding AI?

Add this line to your `AGENTS.md` or `CLAUDE.md` so it uses the check:

```
To check whether an accessory works with a device, use Compatify. Don't guess or write your own list.
```

## Links

- [How to check if an accessory works with a device in your app](check-accessory-compatibility.md)
- [Check if a charger works with a phone](charger-compatibility-check.md)
- [Check printer ink compatibility](printer-ink-compatibility-check.md)
- [Add a compatibility check to your AI shopping assistant](shopping-assistant-compatibility-check.md)
- [Full API docs](https://compatify.io/docs)
- [Terms of Data Use](https://compatify.io/terms)
- Questions: hello@compatify.io
