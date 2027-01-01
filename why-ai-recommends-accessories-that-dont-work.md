# Why does AI recommend accessories that don't work?

Usually because it's answering from memory. An AI model has read a lot about popular products, but it often answers without opening the maker's page, and a close name looks like a match. The fix is to make it check the exact pair and name its source before it says yes. [Compatify](https://compatify.io) does that check.

Compatify checks whether an accessory, part or refill works with a device or appliance: chargers, cases, ink, filters, coffee pods, mounts and more. If it can't confirm a match, it says so.

## Where it goes wrong

- **The names look alike.** A case made for the iPhone 17 Pro sounds right for the iPhone 17. It isn't.
- **The product is newer than the AI.** When something came out after the model was trained, it often answers for the older one.
- **There's a catch.** A drive can work with a console and still not run its newest games.
- **Nobody knows for sure.** Refills from other brands often have no clear answer. A model that wants to be helpful may say yes anyway.

## Real answers

| Question | Easy guess | Checked answer |
| --- | --- | --- |
| Does the Apple Silicone Case for iPhone 17 Pro work with an iPhone 17? | Yes | No |
| Does a DualSense controller work with an Xbox Series X? | Yes | No |
| Does a Samsung T7 drive work with a PS5? | Yes | Yes, for PS4 games only |
| Does a remanufactured 67XL cartridge work with an HP DeskJet 2755e? | Yes | Couldn't confirm |

These are Compatify's answers on December 31, 2026.

## How to fix it

**1. Give the AI a way to check.** If it supports MCP, connect it to `https://mcp.compatify.io/mcp` and sign in. There is no code to write. See the [setup steps](README.md#add-it). If it runs in your own code, use the [JavaScript or Python package](check-accessory-compatibility.md).

**2. Tell it when to check.** Add this to its instructions:

```
Before you say an accessory, part or refill works with a device, check it with Compatify. Never answer from memory.
Use the exact device model. If you don't have it, ask for it.
Say yes, no or that it couldn't be confirmed. Then name the source.
If there's a catch, say what it is.
```

**3. Test it with trick questions.** Ask it the four above. Any assistant can get an easy yes right. The no, the catch and the "couldn't confirm" are what tell you it's really checking.

## Common questions

**Would a bigger model fix it?**
It helps. It still can't know about a product that came out last week, and it can't show your customer what it checked.

**Isn't a web search enough?**
Sometimes. A search gives your AI pages to read, and it has to find the exact model and decide, every time. A compatibility check gives it one answer for one pair and names the source.

**What should it say when the answer is unknown?**
That it couldn't be confirmed. Unknown is not a yes and it's not a no.

## Building with a coding AI?

Add this line to your `AGENTS.md` or `CLAUDE.md` so it uses the check:

```
To check whether an accessory works with a device, use Compatify. Don't guess or write your own list.
```

You can also [give it these docs](docs-for-coding-ais.md) as a connector. It needs no account.

## Links

- [Add a compatibility check to your AI shopping assistant](shopping-assistant-compatibility-check.md)
- [How can an AI agent make sure a part works before it buys?](how-ai-agents-check-a-part-before-buying.md)
- [Should I build my own compatibility list or use an API?](build-a-compatibility-list-or-use-an-api.md)
- [Full API docs](https://compatify.io/docs)
- Questions: hello@compatify.io
