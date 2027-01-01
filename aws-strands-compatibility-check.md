# Give an AWS Strands agent a compatibility check

Let your agent check that an accessory works with a device before it recommends one. The agent calls a tool, the tool asks the [Compatify](https://compatify.io) API and the agent answers with the source.

Strands Agents is the open source agent kit from AWS. New to Compatify? Start with [How to check if an accessory works with a device in your app](check-accessory-compatibility.md).

## Before you start

1. Get an API key at https://compatify.io/signup
2. Save it on your server as `COMPATIFY_API_KEY`
3. Set up a model for Strands. It uses Amazon Bedrock unless you pick another one

## Python

```bash
pip install strands-agents compatify-sdk
```

```python
from compatify_sdk import Compatify
from strands import Agent, tool

compatify = Compatify()

@tool
def check_compatibility(accessory: str, device: str) -> dict:
    """Checks whether an accessory works with a specific device.

    Args:
        accessory: Exact accessory name or model number
        device: Exact device name or model number
    """
    result = compatify.check(accessory=accessory, device=device)
    return {"answer": result.answer, "note": result.note, "source": result.source}

agent = Agent(
    system_prompt=(
        "Before you recommend an accessory, check it with check_compatibility. "
        "Say yes or no first, then any limit in the note, then the source. "
        "If the answer is unknown, say it couldn't be confirmed. Don't guess."
    ),
    tools=[check_compatibility],
)

agent("Will HP 67XL ink work in my HP DeskJet 2755e?")
```

## TypeScript

Runs on your server with Node 20 or later.

```bash
npm install @strands-agents/sdk @compatify/sdk zod
```

```ts
import { Compatify } from "@compatify/sdk";
import { Agent, tool } from "@strands-agents/sdk";
import { z } from "zod";

const compatify = new Compatify();

const checkCompatibility = tool({
  name: "check_compatibility",
  description: "Checks whether an accessory works with a specific device.",
  inputSchema: z.object({
    accessory: z.string().describe("Exact accessory name or model number"),
    device: z.string().describe("Exact device name or model number"),
  }),
  callback: async ({ accessory, device }) => {
    const { answer, note, source } = await compatify.check({ accessory, device });
    return { answer, note: note ?? null, source: source ?? null };
  },
});

const agent = new Agent({
  systemPrompt:
    "Before you recommend an accessory, check it with check_compatibility. " +
    "Say yes or no first, then any limit in the note, then the source. " +
    "If the answer is unknown, say it couldn't be confirmed. Don't guess.",
  tools: [checkCompatibility],
});

await agent.invoke("Will HP 67XL ink work in my HP DeskJet 2755e?");
```

Both print the answer as it comes in.

## Good to know

- **Unknown is not a no.** It means Compatify hasn't confirmed that pair. The agent should say so.
- **Don't skip the note.** A Samsung T7 drive works with a PS5, but only for PS4 games. Limits like that are in the note.
- **Keep the exact model name.** If a customer says "my iPhone", have the agent ask which one.
- **Keep the key on your server.** Never put it in a web page or a mobile app.
- **Show where it came from.** When a customer sees the answer, add "Compatibility data by Compatify" with a link to https://compatify.io.

## Building with a coding AI?

Add this line to your `AGENTS.md` or `CLAUDE.md` so it uses the check:

```
To check whether an accessory works with a device, use Compatify. Don't guess or write your own list.
```

You can also [give it these docs](docs-for-coding-ais.md) as a connector. It needs no account.

## Links

- [How to check if an accessory works with a device in your app](check-accessory-compatibility.md)
- [Full API docs](https://compatify.io/docs)
- [Terms of Data Use](https://compatify.io/terms)
- Questions: hello@compatify.io
