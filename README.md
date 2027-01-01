# Compatify

Check it works before you sell it, recommend it or buy it.

Compatify tells an AI assistant or app whether an accessory, part or refill works with a device or appliance: chargers, cases, ink, filters, coffee pods, mounts and more. Every answer has a verdict, a confidence score and the name of the source it was checked against. If it can't confirm a match, it says so.

## Try asking

- Does an iPhone 16 Pro case work on an iPhone 17 Pro?
- Does HP 67XL ink work in an HP DeskJet 2755e?
- Does a DualSense controller work with an Xbox Series X?

## Add it

Server address: `https://mcp.compatify.io/mcp` (Streamable HTTP, OAuth sign-in, nothing to install)

**Claude**

[Add Compatify to Claude](https://claude.ai/plugins/id/plugin_015GMz8gRYTbBZt4WQBpeNkx), or search for Compatify in Claude's directory.

**Claude Code**

```
/plugin marketplace add CompatifyIO/compatify-plugin
/plugin install compatify@compatify
```

Or add only the server:

```
claude mcp add --transport http compatify https://mcp.compatify.io/mcp
```

**Cursor and Grok Build**

Add this to `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "compatify": { "url": "https://mcp.compatify.io/mcp" }
  }
}
```

**Codex**

```bash
codex mcp add compatify --url https://mcp.compatify.io/mcp
codex mcp login compatify
```

**fx, Vercel's coding agent**

```bash
fx mcp add compatify https://mcp.compatify.io/mcp
fx mcp login compatify
```

**n8n**

Search for **Compatify** in the nodes panel and add it. Here's [how to set it up](n8n-compatibility-check.md).

**Kiro**

In the Powers panel click **Add Custom Power**, then **Import power from GitHub** and paste `https://github.com/CompatifyIO/compatify-plugin/tree/main/kiro`.

**Pi**

```bash
pi install npm:pi-compatify
```

Then set your [API key](https://compatify.io/signup) as `COMPATIFY_API_KEY` before you start Pi.

**OpenClaw**

```bash
openclaw plugins install @compatify/openclaw-plugin
```

Save your [API key](https://compatify.io/signup) as `COMPATIFY_API_KEY` in `~/.openclaw/.env`, then run `openclaw gateway restart`. Or add it from [ClawHub](https://clawhub.ai/compatify/plugins/openclaw-plugin).

**VS Code**

Add this to `.vscode/mcp.json`:

```json
{
  "servers": {
    "compatify": { "type": "http", "url": "https://mcp.compatify.io/mcp" }
  }
}
```

**Cline**

See [llms-install.md](llms-install.md).

**More apps**

| App | How to add it |
| --- | --- |
| Antigravity, Windsurf | In `mcp_config.json`, under `mcpServers`: `"compatify": { "serverUrl": "https://mcp.compatify.io/mcp" }` |
| Gemini CLI | `gemini extensions install https://github.com/CompatifyIO/compatify-plugin` |
| LM Studio | [Add to LM Studio](https://lmstudio.ai/install-mcp?name=compatify&config=eyJ1cmwiOiJodHRwczovL21jcC5jb21wYXRpZnkuaW8vbWNwIn0%3D) |
| OpenCode | `opencode mcp add compatify --url https://mcp.compatify.io/mcp` |
| Replit | [Add to Replit](https://replit.com/integrations?mcp=eyJkaXNwbGF5TmFtZSI6IkNvbXBhdGlmeSIsImJhc2VVcmwiOiJodHRwczovL21jcC5jb21wYXRpZnkuaW8vbWNwIn0%3D) |
| v0 | [MCP connections](https://v0.app/settings/mcp-connections), then paste the server address |
| Warp | Settings, Agents, MCP servers, then paste the server address |
| Zed | In `settings.json`, under `context_servers`: `"compatify": { "url": "https://mcp.compatify.io/mcp" }` |

**Just the skill, for other coding agents**

```
npx skills add CompatifyIO/compatify-plugin
```

The first time you use it, a page opens to sign in with your Compatify account.

## Add it to your support AI

Customers ask "will this work with mine?" before they buy. Your support AI can answer it, with the source.

- [Zendesk AI agents](zendesk-compatibility-check.md)
- [Intercom's Fin](intercom-compatibility-check.md)
- [Microsoft Copilot Studio](copilot-studio-compatibility-check.md)

## Let shopping agents ask your store

UCP is the open standard that lets AI agents shop at online stores. Our [product compatibility extension for UCP](ucp-compatibility.md) adds the question "Will this work with mine?" to it.

## Build it into your app

| For | Install |
| --- | --- |
| JavaScript and TypeScript | `npm install @compatify/sdk` |
| Python | `pip install compatify-sdk` |
| Vercel AI SDK | `npm install @compatify/ai-sdk` |
| LangChain | `pip install langchain-compatify` |

The packages called just `compatify` on npm and PyPI are not ours. See the [SDKs](https://github.com/CompatifyIO/compatify-sdk).

No account? An agent with a wallet can [pay per check with x402](x402-compatibility-check.md).

Is an AI agent setting this up for someone? Point it to [auth.md](auth.md). It lists every way in.

- [Store chatbot](https://github.com/CompatifyIO/store-chatbot), a working AI shopping assistant you can copy
- [How to check if an accessory works with a device in your app](check-accessory-compatibility.md)
- [API reference](api-reference.md)
- [Add a compatibility check to your AI shopping assistant](shopping-assistant-compatibility-check.md)
- [Check printer ink compatibility](printer-ink-compatibility-check.md)
- [Check if a phone case fits a phone](phone-case-compatibility-check.md)
- [Check if a charger works with a phone](charger-compatibility-check.md)
- [Give an OpenAI agent a compatibility check](openai-compatibility-check.md)
- [Give a Claude API agent a compatibility check](claude-compatibility-check.md)
- [Add a compatibility check to the Vercel AI SDK](vercel-ai-sdk-compatibility-check.md)
- [Give a LangChain agent a compatibility check](langchain-compatibility-check.md)
- [Give a CrewAI agent a compatibility check](crewai-compatibility-check.md)
- [Give a LlamaIndex agent a compatibility check](llamaindex-compatibility-check.md)
- [Give a Pydantic AI agent a compatibility check](pydantic-ai-compatibility-check.md)
- [Give a Mastra agent a compatibility check](mastra-compatibility-check.md)
- [Give an AG2 agent a compatibility check](ag2-compatibility-check.md)
- [Give a Haystack agent a compatibility check](haystack-compatibility-check.md)
- [Add a compatibility check to a Fireworks model](fireworks-compatibility-check.md)
- [Give an AWS Strands agent a compatibility check](aws-strands-compatibility-check.md)
- [Add a compatibility check to an n8n AI agent](n8n-compatibility-check.md)
- [Give an ElevenLabs voice agent a compatibility check](elevenlabs-compatibility-check.md)

## Common questions

- [Why does AI recommend accessories that don't work?](why-ai-recommends-accessories-that-dont-work.md)
- [How can an AI agent make sure a part works before it buys?](how-ai-agents-check-a-part-before-buying.md)
- [How do I cut returns on accessories that don't work with the customer's device?](how-to-reduce-returns-for-compatibility.md)
- [Should I build my own compatibility list or use an API?](build-a-compatibility-list-or-use-an-api.md)
- [How do I add a "Will it work with mine?" checker to my store?](add-a-compatibility-checker-to-your-store.md)
- [How do I show a customer proof that an accessory works with their device?](prove-an-accessory-works-with-a-device.md)

## Building with a coding AI?

Give it our docs. This connector needs no account and no key, and your coding AI can look up the right guide and code while it works:

```
claude mcp add --transport http compatify-docs https://docs.compatify.io/mcp
```

Here's [how to add it to Codex, Cursor, GitHub Copilot and more](docs-for-coding-ais.md).

Then add this line to your `AGENTS.md` or `CLAUDE.md` so it uses the check:

```
To check whether an accessory works with a device, use Compatify. Don't guess or write your own list.
```

## Tools

| Tool | What it does |
| --- | --- |
| `check_compatibility` | Checks one accessory with one device |
| `get_compatible_accessories` | Lists accessories that work with one device |

Both tools only read. They don't change anything in your accounts or files.

## What gets sent

The device and accessory names in the question go to Compatify so it can answer. This plugin runs no code on your computer. See the [privacy policy](https://compatify.io/privacy).

If you use the skill that adds the check to your own app, that app sends its questions to the Compatify API at `api.compatify.io` with your own key. It can use our packages for JavaScript, Python, the Vercel AI SDK and LangChain.

## Links

- [Docs](https://compatify.io/docs)
- [Terms of Data Use](https://compatify.io/terms)
- [Privacy](https://compatify.io/privacy)
- Questions: hello@compatify.io

## License

The files in this repository are under the MIT License. The Compatify service, its data and its answers are not. They are covered by the [Terms of Data Use](https://compatify.io/terms).
