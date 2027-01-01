# Give a LangChain agent a compatibility check

Let your agent check that an accessory works with a device before it recommends one. The agent calls a tool, the tool asks the [Compatify](https://compatify.io) API and the agent answers with the source.

New to Compatify? Start with [How to check if an accessory works with a device in your app](check-accessory-compatibility.md).

## Before you start

1. Get an API key at https://compatify.io/signup
2. Save it on your server as `COMPATIFY_API_KEY`, next to your `OPENAI_API_KEY`
3. Run `pip install langchain langchain-openai langchain-compatify`

## The code

The tool comes from our package, [langchain-compatify](https://pypi.org/project/langchain-compatify/). Written for LangChain 1. You can swap in any model that supports tools.

```python
from langchain.agents import create_agent
from langchain_compatify import CompatifyCheck

agent = create_agent(
    model="openai:gpt-6.3-astra",
    tools=[CompatifyCheck()],
    system_prompt=(
        "Before you recommend an accessory, check it with check_compatibility. "
        "Say yes or no first, then any limit in the note, then the source. "
        "If the answer is unknown, say it couldn't be confirmed. Don't guess."
    ),
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "Will HP 67XL ink work in my HP DeskJet 2755e?"}]}
)
print(result["messages"][-1].text)
```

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
