# Compatify

Check it works before you sell it, recommend it or buy it.

Compatify tells an AI assistant or app whether an accessory works with a specific device. Every answer has a verdict, a confidence score and the name of the source it was checked against. When Compatify can't confirm a pair, it says so.

It covers chargers, cables, cases, screen protectors, watch bands, earbuds, docks, SSDs, ink, filters, coffee pods, mounts and PC parts.

## Try asking

- Does an iPhone 16 Pro case work on an iPhone 17 Pro?
- Does HP 67XL ink work in an HP DeskJet 2755e?
- Does a DualSense controller work with an Xbox Series X?

## Add it

Server address: `https://mcp.compatify.io/mcp` (Streamable HTTP, OAuth sign-in, nothing to install)

**Claude**

Open the connector directory in Settings, search for Compatify and connect.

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

**Pi**

```bash
pi mcp add compatify --url https://mcp.compatify.io/mcp
pi mcp login compatify
```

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

**Just the skill, for other coding agents**

```
npx skills add CompatifyIO/compatify-plugin
```

The first time you use it, a page opens to sign in with your Compatify account.

## Build it into your app

- [How to check if an accessory works with a device in your app](check-accessory-compatibility.md)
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
- [Add a compatibility check to an n8n AI agent](n8n-compatibility-check.md)
- [Give an ElevenLabs voice agent a compatibility check](elevenlabs-compatibility-check.md)

## Tools

| Tool | What it does |
| --- | --- |
| `check_compatibility` | Checks one accessory with one device |
| `get_compatible_accessories` | Lists accessories that work with one device |

Both tools only read. They don't change anything in your accounts or files.

## What gets sent

The device and accessory names in the question go to Compatify so it can answer. This plugin runs no code on your computer. See the [privacy policy](https://compatify.io/privacy).

## Links

- [Docs](https://compatify.io/docs)
- [Terms of Data Use](https://compatify.io/terms)
- [Privacy](https://compatify.io/privacy)
- Questions: hello@compatify.io

## License

The files in this repository are under the MIT License. The Compatify service, its data and its answers are not. They are covered by the [Terms of Data Use](https://compatify.io/terms).
