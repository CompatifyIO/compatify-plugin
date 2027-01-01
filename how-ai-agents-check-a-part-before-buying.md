# How can an AI agent make sure a part works before it buys?

Add one step before payment. The agent checks the exact product against the exact device and only buys on a yes. On a no it looks for another one, and when it can't be confirmed it asks the person first. [Compatify](https://compatify.io) gives the agent that answer, with the source it was checked against.

Compatify checks whether an accessory, part or refill works with a device or appliance: chargers, cases, ink, filters, coffee pods, mounts and more. If it can't confirm a match, it says so.

## The rule to give your agent

```
Before you pay for an accessory, part or refill:
1. Get the exact device model. If you don't have it, ask for it.
2. Check the product on the order with Compatify, not one that looks like it.
3. If the answer is yes, read the note. If it has a limit the person may not want, ask first. If not, buy it and name the source.
4. If the answer is no, don't buy it. Find another one and check that one too.
5. If it couldn't be confirmed, don't buy it. Ask the person first.
```

## Three ways to connect it

| Your agent | What to use |
| --- | --- |
| Supports MCP | Connect it to `https://mcp.compatify.io/mcp` and sign in. See the [setup steps](README.md#add-it) |
| Runs in your own code | The package, with an [API key](https://compatify.io/signup) |
| Has a wallet and no account | Pay for each check with x402 |

## In your own code

```bash
npm install @compatify/sdk
```

Save your key on the server as `COMPATIFY_API_KEY`. Call `okToBuy` right before the agent pays.

```js
import { Compatify } from "@compatify/sdk";

const compatify = new Compatify();

async function okToBuy(product, device) {
  try {
    const { answer, note, source } = await compatify.check({ accessory: product, device });
    if (answer === "yes" && source) return { buy: true, note, reason: `Works with ${device}. Checked against: ${source}` };
    if (answer === "no") return { buy: false, reason: `Doesn't work with ${device}. Look for another one.` };
    return { buy: false, reason: `Couldn't confirm it works with ${device}. Ask first.` };
  } catch {
    return { buy: false, reason: "Couldn't check right now. Try again before you buy." };
  }
}

console.log(await okToBuy("HP 67XL ink", "HP DeskJet 2755e"));
console.log(await okToBuy("DualSense controller", "Xbox Series X"));
```

The note is there so your agent can spot a catch. A Samsung T7 drive works with a PS5, but only for PS4 games.

If the check can't run, the agent doesn't buy. Keep it that way.

## With a wallet and no account

Send the question with no key:

```bash
curl -i https://api.compatify.io/v1/query \
  -H "Content-Type: application/json" \
  -d '{"query": "Does HP 67XL ink work with HP DeskJet 2755e?"}'
```

The API answers with status 402, the price and where to send it. An x402 client can pay that in USDC on Base, Polygon or Solana and send the question again. You only pay for a yes, a no or a list with something in it. If there's no answer, nothing is charged. See [the code for JavaScript and Python](x402-compatibility-check.md).

## Common questions

**What if the agent only has a product title?**
Send the title with the exact device model. A model number works best.

**Can it find one that does work?**
Yes. The connector has a second tool, `get_compatible_accessories`, that lists what's confirmed for a device.

**Is there anything it shouldn't buy this way?**
Medical devices, car seats and other safety gear. A person should check those with the maker. Compatify's answers are information, not a guarantee.

## Building with a coding AI?

Add this line to your `AGENTS.md` or `CLAUDE.md` so it uses the check:

```
To check whether an accessory works with a device, use Compatify. Don't guess or write your own list.
```

You can also [give it these docs](docs-for-coding-ais.md) as a connector. It needs no account.

## Links

- [Why does AI recommend accessories that don't work?](why-ai-recommends-accessories-that-dont-work.md)
- [Compatibility API: check if an accessory works with a device](check-accessory-compatibility.md)
- [Full API docs](https://compatify.io/docs)
- [Terms of Data Use](https://compatify.io/terms)
- Questions: hello@compatify.io
