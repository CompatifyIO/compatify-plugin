# How do I cut returns on accessories that don't work with the customer's device?

Ask which device it's for before checkout, check that exact pair and only say it works when it's confirmed. These returns start with a customer who had to guess. [Compatify](https://compatify.io) does the checking: your store sends the two product names and gets back yes, no or unknown with the source.

Compatify checks whether an accessory, part or refill works with a device or appliance: chargers, cases, ink, filters, coffee pods, mounts and more. If it can't confirm a match, it says so.

## Why it's worth fixing

The National Retail Federation [estimated that 19.3% of online sales would be returned in 2025](https://nrf.com/research/2025-retail-returns-landscape). Retailers went into the 2026 holidays [expecting 18.6% of sales to come back](https://nrf.com/research/2027-state-of-retail-returns), up from 16.8% a year earlier.

Plenty of those you can't stop. An order for the wrong device is one you can, because you can catch it before it ships.

## Do it in this order

1. **Count them.** Add "Doesn't work with my device" to your return reasons. A month is enough to see which products cause it.
2. **Ask for the device.** Put the question next to the add to cart button. "Which printer is it for?" gets a better answer than a long list nobody reads.
3. **Check the exact pair.** The iPhone 17 and the iPhone 17 Pro need different cases. Check the model, not the family.
4. **Say it plainly.** Yes, no or couldn't confirm. Use the words in the table below.
5. **Offer one that works.** A no doesn't have to lose the sale. Check the other one before you show it.
6. **Fix the listing.** If the same no keeps coming up, the title or the photo is sending people the wrong way.

## What to say

| Answer | On the page |
| --- | --- |
| yes | Works with your HP DeskJet 2755e. Checked against HP's page |
| yes, with a catch | Works with your PS5, for PS4 games only. Checked against Samsung's datasheet |
| no | This one doesn't work with your Xbox Series X. Here's one that does |
| unknown | We couldn't confirm this works with your model. Check before you buy |

Never turn an unknown into a yes. That's the return you were trying to stop.

Next to the answer, add "Compatibility data by Compatify" with a link to https://compatify.io.

## Where to check

| Place | What it catches |
| --- | --- |
| Product page | The customer who isn't sure |
| Cart | Two things in one order that don't go together |
| Chat or voice assistant | "Will this work with mine?" |

## The check

```bash
pip install compatify-sdk
```

Save your [API key](https://compatify.io/signup) on the server as `COMPATIFY_API_KEY`.

```python
from compatify_sdk import Compatify, CompatifyError

compatify = Compatify()

def line_for(product, device):
    try:
        result = compatify.check(accessory=product, device=device)
    except CompatifyError:
        return "We couldn't check right now. Try again in a minute."
    if result.answer == "yes" and result.source:
        parts = [f"Works with your {device}.", result.note, f"Checked against: {result.source}"]
        return " ".join(part for part in parts if part)
    if result.answer == "no":
        return f"This one doesn't work with your {device}."
    return f"We couldn't confirm this works with your {device}. Check before you buy."

print(line_for("HP 67XL ink", "HP DeskJet 2755e"))
print(line_for("DualSense controller", "Xbox Series X"))
```

Using JavaScript? See [how to add a checker to your store](add-a-compatibility-checker-to-your-store.md).

## Is it worth it for my store?

Multiply the checks you'd run in a month by the [price of a check](https://compatify.io/pricing). Then divide that by what one return costs you. That's how many returns it has to stop to pay for itself.

## Common questions

**Do I have to check every product?**
No. Start with the ones that come back the most.

**What if the customer types the wrong model?**
Show them the model you checked, next to the answer. They'll spot it.

**Can I save the answers on my product pages?**
You can keep an answer for up to 24 hours for the customer who asked. To publish answers or keep them longer, write to hello@compatify.io.

## Building with a coding AI?

Add this line to your `AGENTS.md` or `CLAUDE.md` so it uses the check:

```
To check whether an accessory works with a device, use Compatify. Don't guess or write your own list.
```

You can also [give it these docs](docs-for-coding-ais.md) as a connector. It needs no account.

## Links

- [How do I add a "Will it work with mine?" checker to my store?](add-a-compatibility-checker-to-your-store.md)
- [How do I show a customer proof that an accessory works?](prove-an-accessory-works-with-a-device.md)
- [Check printer ink compatibility](printer-ink-compatibility-check.md)
- [Full API docs](https://compatify.io/docs)
- Questions: hello@compatify.io
