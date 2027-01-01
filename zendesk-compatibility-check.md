# Add a compatibility check to your Zendesk AI agent

Customers ask "will this work with mine?" before they buy and "why doesn't this work?" after. Connect [Compatify](https://compatify.io) and your AI agent checks the exact accessory and device, then answers with the source. There's no code to write.

## What you need

- Zendesk Suite Growth or higher, or Support Team or higher
- An admin login, because only admins can add a connection
- A Compatify account

## 1. Connect Compatify

1. In Admin Center, open **Apps and integrations**, then **Connections** and **Connections** again
2. Click **Add connection**, choose **Connect to an MCP server** and click **Next**
3. Name it `Compatify`, describe it as `Checks whether an accessory works with a device` and click **Next**
4. In the server URL box, paste `https://mcp.compatify.io/mcp` and click **Test URL**
5. Sign in to Compatify in the window that opens and approve
6. Click **Save**
7. On the connection page, tick **check_compatibility**

If Zendesk asks for a client ID, the sign-in didn't set itself up. Check the address and try again.

## 2. Choose what comes back

1. On the same page, open the menu next to **check_compatibility** and choose **Configure output schema**
2. Click **Make API call** and run it with `HP 67XL ink` as the accessory and `HP DeskJet 2755e` as the device
3. Choose **Map outputs**, keep these five and click **Save**: `compatible`, `confidence`, `notes`, `source_name` and `under_review`

## 3. Build the check

1. In Admin Center, open **Apps and integrations**, then **Actions** and **Action flows**
2. Click **Create flow**. If a prompt window opens, click **Create manually instead**
3. Name it `Check compatibility`, describe it as `Checks whether an accessory works with the customer's device` and click **Next**
4. Click **+ Add trigger** and choose **Run on demand**. It's the only trigger an AI agent can start
5. Give the trigger two text inputs, `accessory` and `device`
6. Click the **Add step** icon. Under **External actions**, pick **Compatify**, then **check_compatibility**
7. Fill in the accessory and the device from your two inputs. Leave the other fields empty
8. Click **Save**, then **Activate**

Keep the check as the last step. The AI agent only sees what the last step returns.

## 4. Let your AI agent use it

1. In the AI agents workspace, pick your agent and open **Build**, **Knowledge**, then **Procedures**
2. Click **Create procedure** and paste the text below. Where it says [Check compatibility], type `/` and pick the action flow
3. Click **Generate procedure**, look it over and click **Publish procedure**
4. Use the procedure in the use case where customers ask about products

```text
Use this when a customer asks if an accessory, part or refill works with their device.
Get the exact name or model number of both. If one is missing, ask for it.
Run [Check compatibility].
If compatible is true and confidence is 0.7 or higher, say yes, give any limit in notes and name the source.
If compatible is false and confidence is 0.7 or higher, say no and name the source.
In every other case, or if under_review is true, say it couldn't be confirmed and offer to pass them to a person. Don't guess.
```

## Try it

Ask the agent: "Will HP 67XL ink work in my HP DeskJet 2755e?"

It should say yes and name the source.

## Good to know

- **Unknown is not a no.** It means Compatify hasn't confirmed that pair. The agent should say so.
- **Don't skip the notes.** A Samsung T7 drive works with a PS5, but only for PS4 games. Limits like that are in `notes`.
- **Get the exact model name.** If a customer says "my iPhone", the agent should ask which one.
- **Your team can use it too.** If you have Zendesk Copilot, auto assist can run the same action flow when a person is answering.
- **Show where it came from.** When a customer sees the answer, add "Compatibility data by Compatify" with a link to https://compatify.io.

## Links

- [Zendesk's page on MCP connections](https://support.zendesk.com/hc/en-us/articles/10497779528730)
- [Add the check to Intercom's Fin](intercom-compatibility-check.md)
- [Add the check to a Microsoft Copilot Studio agent](copilot-studio-compatibility-check.md)
- [How to cut returns on accessories that don't work with the customer's device](how-to-reduce-returns-for-compatibility.md)
- [Full API docs](https://compatify.io/docs)
- [Terms of Data Use](https://compatify.io/terms)
- Questions: hello@compatify.io
