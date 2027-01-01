# Give an ElevenLabs voice agent a compatibility check

Let your voice agent check that an accessory works with a device before it recommends one. ElevenLabs calls the [Compatify](https://compatify.io) API for you, so there's no server to run.

New to Compatify? Start with [How to check if an accessory works with a device in your app](check-accessory-compatibility.md).

## Before you start

You need an ElevenLabs agent and a Compatify API key from https://compatify.io/signup

## Add the tool

1. Open your agent, go to its tools and choose **Add Tool**
2. Set **Tool Type** to **Webhook**
3. Fill in these fields:

| Field | What to enter |
| --- | --- |
| Name | `check_compatibility` |
| Description | `Checks whether an accessory works with a specific device. Use it before recommending an accessory.` |
| Method | `POST` |
| URL | `https://api.compatify.io/v1/query` |
| Content Type | JSON |

4. Add a header named `Authorization`. Choose **Secret**, create a new secret and enter `Bearer ` followed by your Compatify key
5. Add one body parameter:

| Field | What to enter |
| --- | --- |
| Identifier | `query` |
| Data Type | String |
| Required | Yes |
| Value Type | LLM Prompt |
| Description | `One question like this: Does HP 67XL ink work with HP DeskJet 2755e? Use exact product names or model numbers.` |

## Tell the agent how to use it

Add this to the agent's system prompt:

```text
Before you recommend an accessory, check it with check_compatibility.
If compatible is true and confidence is 0.7 or higher, say yes, give any limit in notes and name the source.
If compatible is false and confidence is 0.7 or higher, say no and name the source.
In every other case, or if under_review is true, say it couldn't be confirmed. Don't guess.
If the customer doesn't give an exact model, ask for it first.
```

## Try it

Ask the agent: "Will HP 67XL ink work in my HP DeskJet 2755e?"

It should say yes and name the source.

## Good to know

- **Unknown is not a no.** It means Compatify hasn't confirmed that pair. The agent should say so.
- **Don't skip the notes.** A Samsung T7 drive works with a PS5, but only for PS4 games. Limits like that are in `notes`.
- **Keep the key in a secret.** Never put it in the prompt.
- **Show where it came from.** If your page or transcript shows the answer, add "Compatibility data by Compatify" with a link to https://compatify.io.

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
