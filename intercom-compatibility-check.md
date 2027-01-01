# Add a compatibility check to Intercom's Fin

Customers ask "will this work with mine?" before they buy and "why doesn't this work?" after. Connect [Compatify](https://compatify.io) and Fin checks the exact accessory and device, then answers with the source. There's no code to write.

## What you need

- An Intercom workspace with Fin and the **Custom MCP** tile. Intercom says it's for US-hosted workspaces right now
- A Compatify account

## 1. Connect Compatify

1. In Intercom, open **Settings**, **Integrations**, then **Data connectors**
2. Click the **Custom MCP** tile
3. Name it `Compatify` and paste `https://mcp.compatify.io/mcp` as the URL. Leave the access token empty
4. Click **Add MCP Server**, sign in to Compatify and approve
5. In the Compatify section, click **+ New** and choose **check_compatibility**

## 2. Set up the check

Open the new connector and go through its tabs.

| Tab | What to do |
| --- | --- |
| API | For `accessory` and `device`, set **Data Source** to **Let Fin decide**. For `category` and `confidence_threshold`, choose **Ignore Input** |
| API | Test it with **Live response**. Use `HP 67XL ink` and `HP DeskJet 2755e`. `compatible` should be true |
| Data | Let Fin read `compatible`, `confidence`, `notes`, `source_name` and `under_review` |
| Use | Set **How should Fin use this connector?** to **Enabled (direct trigger)** and pick your audience |
| Security | Look over the checks, then click **Set live** |

Fin reads the connector's description to decide when to use it. This one works well:

```text
Checks whether an accessory, part or refill works with a customer's device or appliance. Use it whenever a customer asks if something works with what they have.
```

## 3. Tell Fin how to answer

Add this to Fin's guidance:

```text
When a customer asks if an accessory, part or refill works with their device, get the exact name or model number of both, then check it with Compatify.
If compatible is true and confidence is 0.7 or higher, say yes, give any limit in notes and name the source.
If compatible is false and confidence is 0.7 or higher, say no and name the source.
In every other case, or if under_review is true, say it couldn't be confirmed and offer to pass them to a person. Don't guess.
```

## Try it

Ask Fin: "Will HP 67XL ink work in my HP DeskJet 2755e?"

It should say yes and name the source.

## Good to know

- **Unknown is not a no.** It means Compatify hasn't confirmed that pair. Fin should say so.
- **Don't skip the notes.** A Samsung T7 drive works with a PS5, but only for PS4 games. Limits like that are in `notes`.
- **Get the exact model name.** If a customer says "my iPhone", Fin should ask which one.
- **One check at a time.** Fin makes one connector call per reply. If a customer asks about two products, it checks them one after the other.
- **Show where it came from.** When a customer sees the answer, add "Compatibility data by Compatify" with a link to https://compatify.io.

## Links

- [Intercom's page on MCP connectors](https://www.intercom.com/help/en/articles/11461635)
- [Add the check to a Zendesk AI agent](zendesk-compatibility-check.md)
- [Add the check to a Microsoft Copilot Studio agent](copilot-studio-compatibility-check.md)
- [How to cut returns on accessories that don't work with the customer's device](how-to-reduce-returns-for-compatibility.md)
- [Full API docs](https://compatify.io/docs)
- [Terms of Data Use](https://compatify.io/terms)
- Questions: hello@compatify.io
