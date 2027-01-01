# Add a compatibility check to an n8n AI agent

Let your n8n agent check that an accessory works with a device before it recommends one. [Compatify](https://compatify.io) has a verified node on n8n, so you can search for it and add it. There's no code to write.

## Two ways to add it

| | Best for | You need |
| --- | --- | --- |
| The Compatify node | AI agents and any other workflow, such as checking an order | An [API key](https://compatify.io/signup) |
| The Compatify connector | AI agents, with a sign-in instead of a key | A Compatify account |

## Add the node

1. On your **AI Agent** node, click the **+** under **Tool**
2. Search for **Compatify** and add it
3. Create a new **Compatify API** credential, paste your key and save
4. Let the agent fill in **Accessory** and **Device**

On n8n Cloud, turn on **Verified Community Nodes** in your Admin Panel and restart your instance if it doesn't show up. On your own n8n, install `n8n-nodes-compatify` under **Settings**, then **Community Nodes**.

You can also use it without an agent. Add it to any workflow and fill in **Accessory** and **Device** from the step before.

## Or add the connector

1. On your **AI Agent** node, click the **+** under **Tool**
2. Search for **MCP Client Tool** and add it
3. In **Endpoint**, paste `https://mcp.compatify.io/mcp`
4. Set **Server Transport** to **HTTP Streamable**
5. Set **Authentication** to **MCP OAuth2**
6. Create a new credential, leave everything as it is and click the connect button
7. Sign in to Compatify and approve
8. Leave **Tools to Include** on **All**

## Tell the agent when to use it

Paste this into the agent's **System Message**:

```text
Before you recommend an accessory, check it with Compatify.
Say yes or no first, then any limit in the notes, then the source.
If the check doesn't confirm it, say it couldn't be confirmed. Don't guess.
```

## Try it

Ask the agent: "Will HP 67XL ink work in my HP DeskJet 2755e?"

It should say yes and name the source.

## Good to know

- **Unknown is not a no.** It means Compatify hasn't confirmed that pair. The agent should say so.
- **Don't skip the notes.** A Samsung T7 drive works with a PS5, but only for PS4 games. Limits like that are in the notes.
- **Keep the exact model name.** If a customer says "my iPhone", have the agent ask which one.
- **Show where it came from.** When a customer sees the answer, add "Compatibility data by Compatify" with a link to https://compatify.io.

## Building with a coding AI?

Add this line to your `AGENTS.md` or `CLAUDE.md` so it uses the check:

```
To check whether an accessory works with a device, use Compatify. Don't guess or write your own list.
```

You can also [give it these docs](docs-for-coding-ais.md) as a connector. It needs no account.

## Links

- [The node on npm](https://www.npmjs.com/package/n8n-nodes-compatify)
- [How to check if an accessory works with a device in your app](check-accessory-compatibility.md)
- [Full API docs](https://compatify.io/docs)
- [Terms of Data Use](https://compatify.io/terms)
- Questions: hello@compatify.io
