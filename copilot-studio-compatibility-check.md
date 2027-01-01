# Add a compatibility check to a Microsoft Copilot Studio agent

Let your Copilot Studio agent check that an accessory works with a device before it recommends one. Connect [Compatify](https://compatify.io) and the agent answers with the source. There's no code to write.

It works for a store's shopping agent, a support agent or an IT desk that gets asked which dock or toner to order.

## 1. Connect Compatify

1. Open your agent in Copilot Studio and go to its **Tools** page
2. Click **Add a tool**, **New tool**, then **Model Context Protocol**
3. Fill in these fields:

| Field | What to enter |
| --- | --- |
| Server name | `Compatify` |
| Server description | `Checks whether an accessory, part or refill works with a device or appliance. Use it before recommending an accessory.` |
| Server URL | `https://mcp.compatify.io/mcp` |

4. For authentication, pick **OAuth 2.0**, then **Dynamic discovery**. The other two choices need a client ID, which you won't have
5. Click **Create**, then **Next**
6. Choose **Create a new connection**, sign in to Compatify and approve
7. Click **Add to agent**

## 2. Keep only the check

1. Open the Compatify tool and turn off **Allow all**
2. Leave **check_compatibility** on and turn the other tool off
3. If customers will use the agent, open **Additional details** and set **Credentials to use** to **Maker-provided credentials**. That way they aren't asked to sign in
4. Click **Save**, then **Publish**

## 3. Tell the agent how to answer

Add this to the agent's instructions:

```text
Before you recommend an accessory, part or refill, check it with check_compatibility.
Get the exact name or model number of both products. If one is missing, ask for it.
If compatible is true and confidence is 0.7 or higher, say yes, give any limit in notes and name the source.
If compatible is false and confidence is 0.7 or higher, say no and name the source.
In every other case, or if under_review is true, say it couldn't be confirmed. Don't guess.
```

## Try it

Ask the agent: "Will HP 67XL ink work in my HP DeskJet 2755e?"

It should say yes and name the source.

## Good to know

- **Unknown is not a no.** It means Compatify hasn't confirmed that pair. The agent should say so.
- **Don't skip the notes.** A Samsung T7 drive works with a PS5, but only for PS4 games. Limits like that are in `notes`.
- **Get the exact model name.** If someone says "my laptop", the agent should ask which one.
- **Your company's rules still apply.** Copilot Studio treats the connection like any other Power Platform connector, so an admin may have to allow it.
- **Show where it came from.** When a customer sees the answer, add "Compatibility data by Compatify" with a link to https://compatify.io.

## Links

- [Microsoft's page on MCP servers in Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/mcp-add-existing-server-to-agent)
- [Add the check to a Zendesk AI agent](zendesk-compatibility-check.md)
- [Add the check to Intercom's Fin](intercom-compatibility-check.md)
- [Full API docs](https://compatify.io/docs)
- [Terms of Data Use](https://compatify.io/terms)
- Questions: hello@compatify.io
