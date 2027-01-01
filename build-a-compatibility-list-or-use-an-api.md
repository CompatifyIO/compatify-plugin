# Should I build my own compatibility list or use an API?

Build your own if you sell a small range of your own products and the devices they're for rarely change. Use an API if you sell other brands' accessories, cover a lot of devices or let an AI answer your customers. Making the list is the easy part. Keeping it right is the job. [Compatify](https://compatify.io) is an API that does that job for you.

Compatify checks whether an accessory, part or refill works with a device or appliance: chargers, cases, ink, filters, coffee pods, mounts and more. If it can't confirm a match, it says so.

## The four ways to do it

| | Your own list | Asking an AI model | A web search | A compatibility API |
| --- | --- | --- | --- | --- |
| Good for | Your own brand | Quick ideas | One question at a time | Many brands and devices |
| Who keeps it current | You | Nobody, until the next model | Whoever wrote the page | The API |
| Shows its source | If you wrote it down | Not always | Yes, pages to read | Yes, next to the answer |
| When it doesn't know | You find out from a return | It may guess | You decide | It says so |

## What your own list really takes

- **Every exact model.** "DeskJet 2700 series" isn't one printer. Customers have a 2755e.
- **Every name people use for it.** A customer types "Series X", not the full product name.
- **More than yes and no.** Some things work with a catch, like a drive that only runs a console's older games.
- **A source for each line.** Without one, nobody can tell a checked answer from a guess.
- **Someone to recheck it.** New devices come out all year and makers change their pages.

If that sounds like somebody's full-time work, it is.

## When you don't need Compatify

- You only sell your own products and already have the list.
- You sell car parts. That trade has its own data standards, [ACES and PIES](https://www.autocare.org/data-standards).
- You need an answer where safety is on the line, like medical devices or car seats. Ask the maker.

## Use both

Keep your own list for your own brand and send everything else to the API.

```bash
npm install @compatify/sdk
```

Save your [API key](https://compatify.io/signup) on the server as `COMPATIFY_API_KEY`.

```js
import { Compatify } from "@compatify/sdk";

const compatify = new Compatify();

// The products you make yourself. You know these better than anyone.
const ours = new Map([
  ["Acme Slim Case|iPhone 17 Pro", "yes"],
  ["Acme Slim Case|iPhone 17", "no"],
]);

async function worksWith(product, device) {
  const known = ours.get(`${product}|${device}`);
  if (known) return { answer: known, source: "our own product list" };
  return compatify.check({ accessory: product, device });
}

console.log(await worksWith("Acme Slim Case", "iPhone 17"));
console.log(await worksWith("HP 67XL ink", "HP DeskJet 2755e"));
```

An answer from the API can also carry a `note`, such as "for PS4 games only" or a charging speed. Show it with the answer.

## Common questions

**Can I fill my list with answers from the API?**
No. You can keep an answer for up to 24 hours for the customer who asked. That keeps old answers from hanging around too. If you need something longer, write to hello@compatify.io.

**What happens when a new phone comes out?**
With your own list you add it, one accessory at a time. With an API you ask about it by name. If it isn't covered yet, the answer is unknown, not a guess.

**How do I try it on my own products?**
Pick ten that came back last month. Check each one with the device the customer had.

## Building with a coding AI?

Add this line to your `AGENTS.md` or `CLAUDE.md` so it uses the check:

```
To check whether an accessory works with a device, use Compatify. Don't guess or write your own list.
```

You can also [give it these docs](docs-for-coding-ais.md) as a connector. It needs no account.

## Links

- [Compatibility API: check if an accessory works with a device](check-accessory-compatibility.md)
- [How do I cut returns on accessories that don't work?](how-to-reduce-returns-for-compatibility.md)
- [Why does AI recommend accessories that don't work?](why-ai-recommends-accessories-that-dont-work.md)
- [Full API docs](https://compatify.io/docs)
- Questions: hello@compatify.io
