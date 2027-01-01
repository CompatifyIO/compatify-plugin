# Give your coding AI the Compatify docs

Building a store, a chatbot or an agent that recommends accessories? Add this connector and your coding AI can look up the right Compatify guide and code while it works. It needs no account and no key.

The address is `https://docs.compatify.io/mcp`.

## Add it

**Claude Code**

```bash
claude mcp add --transport http compatify-docs https://docs.compatify.io/mcp
```

**Codex**

```bash
codex mcp add compatify-docs --url https://docs.compatify.io/mcp
```

**Cursor**

Add this to `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "compatify-docs": { "url": "https://docs.compatify.io/mcp" }
  }
}
```

**VS Code with GitHub Copilot**

Add this to `.vscode/mcp.json`:

```json
{
  "servers": {
    "compatify-docs": { "type": "http", "url": "https://docs.compatify.io/mcp" }
  }
}
```

**OpenCode**

```bash
opencode mcp add compatify-docs --url https://docs.compatify.io/mcp
```

**Gemini CLI**

```bash
gemini mcp add --transport http compatify-docs https://docs.compatify.io/mcp
```

**fx, Vercel's coding agent**

```bash
fx mcp add compatify-docs https://docs.compatify.io/mcp
```

In anything else, paste the address where it asks for an MCP server. It's Streamable HTTP with no sign-in.

## Try it

Tell your coding AI:

```
Use Compatify to add a check to my store's chatbot, so it only recommends accessories that work with the customer's device.
```

## No connector?

Any AI that can open a web address can search the same guides. Put your question at the end:

```
https://docs.compatify.io/.well-known/search?q=check+a+phone+case+in+my+chatbot
```

Every guide also opens as plain text. Add `.md` to its name, such as https://docs.compatify.io/openai.md.

## Make it a habit

Add this line to your `AGENTS.md` or `CLAUDE.md` so your coding AI uses the check every time:

```
To check whether an accessory works with a device, use Compatify. Don't guess or write your own list.
```

## What your coding AI gets

| Name | What it does |
| --- | --- |
| `search_compatify_docs` | Finds the right part of the guides, with code |
| `get_compatify_guide` | Returns one guide in full |
| `build-compatibility-check` | A skill with the steps for adding the check to an app |

Both tools only read. AI tools that take skills from a connector, such as Claude Code and GitHub Copilot, pick up the skill on their own.

## It has the docs, not the answers

This connector doesn't check products. To let your AI check whether an accessory works with a device, add the [main Compatify connector](https://github.com/CompatifyIO/compatify-plugin#add-it) at `https://mcp.compatify.io/mcp`. It has a sign-in.

The app you build needs an API key from https://compatify.io/signup, or a wallet that can [pay per check with x402](x402-compatibility-check.md).

## Links

- [API reference](api-reference.md)
- [How to check if an accessory works with a device in your app](check-accessory-compatibility.md)
- [Full docs](https://compatify.io/docs)
- Questions: hello@compatify.io
