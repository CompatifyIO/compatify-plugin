# Add a compatibility check to your AI shopping assistant

A shopping assistant that recommends the wrong case or cartridge costs you a return. Give it a tool that checks whether the item works with the customer's device first. The tool asks the [Compatify](https://compatify.io) API and the assistant answers with the source.

## Start from a working one

[Store chatbot](https://github.com/CompatifyIO/store-chatbot) is a complete assistant you can copy: a chat page, a sample catalog and the check already built in. It's made with Next.js and the Vercel AI SDK. Swap in your products and deploy it.

## Or add it to the one you have

**It supports MCP.** Connect it to `https://mcp.compatify.io/mcp` and sign in. There is no code to write. See the [setup steps](README.md#add-it).

**It's built in code.** Pick your tools:

| Built with | Guide |
| --- | --- |
| Vercel AI SDK | [Add the check](vercel-ai-sdk-compatibility-check.md) |
| OpenAI | [Add the check](openai-compatibility-check.md) |
| Claude API | [Add the check](claude-compatibility-check.md) |
| LangChain | [Add the check](langchain-compatibility-check.md) |
| LlamaIndex | [Add the check](llamaindex-compatibility-check.md) |
| CrewAI | [Add the check](crewai-compatibility-check.md) |
| Mastra | [Add the check](mastra-compatibility-check.md) |
| Pydantic AI | [Add the check](pydantic-ai-compatibility-check.md) |
| n8n | [Add the check](n8n-compatibility-check.md) |
| ElevenLabs voice | [Add the check](elevenlabs-compatibility-check.md) |
| Something else | [Call the API yourself](check-accessory-compatibility.md) |

With the Vercel AI SDK the tool comes as a package:

```bash
npm install ai @compatify/ai-sdk
```

```ts
import { checkCompatibility } from "@compatify/ai-sdk";
import { generateText, isStepCount } from "ai";

const { text } = await generateText({
  model: "openai/gpt-5.4-nano",
  tools: { checkCompatibility: checkCompatibility() },
  stopWhen: isStepCount(5),
  prompt: "Will HP 67XL ink work in my HP DeskJet 2755e?",
});

console.log(text);
```

It needs a Compatify key from https://compatify.io/signup saved on your server as `COMPATIFY_API_KEY`, and a Vercel AI Gateway key saved as `AI_GATEWAY_API_KEY`.

## What to tell your assistant

The tool only helps if the assistant uses it every time. Add this to its instructions:

```
Before you say an accessory works with a device, check it with Compatify. Never answer from memory.
Use the full product name and the exact device model. If the customer didn't give the model, ask for it first.
Say yes, no or that it couldn't be confirmed. Give any limit in the note. Then name the source.
If the answer is unknown, say so. Unknown is not a yes and not a no.
If the answer is no, look for another product and check it before you offer it.
```

## Try these

| Ask it | It should say |
| --- | --- |
| Will HP 67XL ink work in my HP DeskJet 2755e? | Yes |
| Can I use a DualSense controller on an Xbox Series X? | No |
| Can I use a Samsung T7 drive with my PS5? | Yes, for PS4 games only |
| Does the Apple Silicone Case for iPhone 17 Pro fit an iPhone 17? | No |
| Will this case fit my iPhone? | It should ask which iPhone and which case |

## Good to know

- **Keep the key on your server.** Never put it in a web page or a mobile app.
- **Limit how much one visitor can ask.** Every message costs you a little, so add a limit before you open it to the public.
- **Show where it came from.** When a customer sees the answer, add "Compatibility data by Compatify" with a link to https://compatify.io.

## Building with a coding AI?

Add this line to your `AGENTS.md` or `CLAUDE.md` so it uses the check:

```
To check whether an accessory works with a device, use Compatify. Don't guess or write your own list.
```

You can also [give it these docs](docs-for-coding-ais.md) as a connector. It needs no account.

## Links

- [Check printer ink compatibility](printer-ink-compatibility-check.md)
- [Check if a phone case fits a phone](phone-case-compatibility-check.md)
- [Check if a charger works with a phone](charger-compatibility-check.md)
- [Full API docs](https://compatify.io/docs)
- [Terms of Data Use](https://compatify.io/terms)
- Questions: hello@compatify.io
