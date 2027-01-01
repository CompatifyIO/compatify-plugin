# How do I show a customer proof that an accessory works with their device?

Show the answer, any catch, the source it was checked against and the date it was last checked. "Works with iPhone 17 Pro" is a claim. Add Apple's page and a date and it's something a customer can trust. [Compatify](https://compatify.io) sends them back with the answer, so you don't have to look them up.

Compatify checks whether an accessory, part or refill works with a device or appliance: chargers, cases, ink, filters, coffee pods, mounts and more. If it can't confirm a match, it says so.

## What good proof has

| Show | Why it matters |
| --- | --- |
| The exact product and device | The customer can see it's about theirs |
| Yes, no or couldn't confirm | No "should work" |
| Any catch | "For PS4 games only" belongs next to the yes |
| The source | The maker's page beats a review |
| The date it was last checked | Makers change things |

## Real proof lines

These came from Compatify on December 31, 2026.

| Product and device | Proof |
| --- | --- |
| HP 67XL ink, HP DeskJet 2755e | Works. HP's 67XL page, checked December 9, 2026 |
| Apple Silicone Case for iPhone 17 Pro, iPhone 17 Pro | Works. Apple's page for the case, checked November 12, 2026 |
| Samsung T7 drive, PS5 | Works, for PS4 games only. Samsung's datasheet, checked December 30, 2026 |
| DualSense controller, Xbox Series X | Doesn't work. Microsoft's Xbox support page, checked December 30, 2026 |

## Get it in your app

```bash
npm install @compatify/sdk
```

Save your [API key](https://compatify.io/signup) on the server as `COMPATIFY_API_KEY`.

```js
import { Compatify } from "@compatify/sdk";

const compatify = new Compatify();
const day = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

async function proof(product, device) {
  const { answer, note, source, lastVerifiedAt, checkedRecently } = await compatify.check({ accessory: product, device });
  if (answer === "unknown" || !source) return `We couldn't confirm ${product} works with ${device}.`;

  const lines = [`${product} ${answer === "yes" ? "works" : "doesn't work"} with ${device}.`];
  if (note) lines.push(note);
  lines.push(`Checked against: ${source}`);
  if (lastVerifiedAt) lines.push(`Last checked: ${day.format(new Date(lastVerifiedAt))}`);
  if (!checkedRecently) lines.push("This hasn't been rechecked lately.");
  return lines.join("\n");
}

console.log(await proof("HP 67XL ink", "HP DeskJet 2755e"));
```

It prints:

```
HP 67XL ink works with HP DeskJet 2755e.
Consumable is in the printer's supported list.
Checked against: manufacturer spec, HP 67XL Tri-color High Yield Original Ink Cartridge page
Last checked: December 9, 2026
```

Next to it, add "Compatibility data by Compatify" with a link to https://compatify.io.

## Words to use and words to skip

| Say | Don't say | Why |
| --- | --- | --- |
| Checked against HP's page | Approved by HP | The maker didn't check your product page |
| Works with your model | Guaranteed to work | A check is information, not a guarantee |
| Couldn't confirm | Should be fine | The customer will read it as a yes |

Don't use the maker's logo either. The name is enough.

## Common questions

**Where should the proof go?**
Right next to the answer, where the customer decides. Nobody looks for it in a policy page.

**My AI assistant gives the answer. How does it show proof?**
Tell it to name the source every time. If it can't name one, it guessed.

**Can I print it on the product page for good?**
Ask again when the customer asks, so the date stays real. You can keep an answer for up to 24 hours for that customer. To publish answers, write to hello@compatify.io.

**What if the customer shows me proof that says something else?**
Check the exact models first. Most mix-ups are two products with almost the same name.

## Building with a coding AI?

Add this line to your `AGENTS.md` or `CLAUDE.md` so it uses the check:

```
To check whether an accessory works with a device, use Compatify. Don't guess or write your own list.
```

You can also [give it these docs](docs-for-coding-ais.md) as a connector. It needs no account.

## Links

- [How do I cut returns on accessories that don't work?](how-to-reduce-returns-for-compatibility.md)
- [How do I add a "Will it work with mine?" checker to my store?](add-a-compatibility-checker-to-your-store.md)
- [Compatibility API: check if an accessory works with a device](check-accessory-compatibility.md)
- [Full API docs](https://compatify.io/docs)
- Questions: hello@compatify.io
