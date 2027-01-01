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

Runs on your server with Node 20 or later. `caseMessage` gives you a line to show at the add to cart button.

```bash
npm install @compatify/sdk
```

```js
import { Compatify } from "@compatify/sdk";

const compatify = new Compatify();

async function caseMessage(phoneCase, phone) {
  const { answer, note, source } = await compatify.check({ accessory: phoneCase, device: phone });
  if (answer === "yes") return [`Fits your ${phone}.`, note, `Checked against: ${source}`].filter(Boolean).join(" ");
  if (answer === "no") return `This case doesn't fit your ${phone}.`;
  return `We couldn't confirm this fits your ${phone}. Check the model before you buy.`;
}

console.log(await caseMessage("Apple Silicone Case for iPhone 17 Pro", "iPhone 17"));
```

## Python

```bash
pip install compatify-sdk
```

```python
from compatify_sdk import Compatify

compatify = Compatify()

def case_message(phone_case, phone):
    result = compatify.check(accessory=phone_case, device=phone)
    if result.answer == "yes":
        parts = [f"Fits your {phone}.", result.note, f"Checked against: {result.source}"]
        return " ".join(part for part in parts if part)
    if result.answer == "no":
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

You can also [give it these docs](docs-for-coding-ais.md) as a connector. It needs no account.

## Links

- [How to check if an accessory works with a device in your app](check-accessory-compatibility.md)
- [Check if a charger works with a phone](charger-compatibility-check.md)
- [Check printer ink compatibility](printer-ink-compatibility-check.md)
- [Add a compatibility check to your AI shopping assistant](shopping-assistant-compatibility-check.md)
- [Full API docs](https://compatify.io/docs)
- [Terms of Data Use](https://compatify.io/terms)
- Questions: hello@compatify.io
