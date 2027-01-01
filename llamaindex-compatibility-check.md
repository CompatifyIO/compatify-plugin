# Give a LlamaIndex agent a compatibility check

Let your agent check that an accessory works with a device before it recommends one. The agent calls a tool, the tool asks the [Compatify](https://compatify.io) API and the agent answers with the source.

New to Compatify? Start with [How to check if an accessory works with a device in your app](check-accessory-compatibility.md).

## Before you start

1. Get an API key at https://compatify.io/signup
2. Save it on your server as `COMPATIFY_API_KEY`, next to your `OPENAI_API_KEY`
3. Run `pip install llama-index-core llama-index-llms-openai requests`

## The code

Written for LlamaIndex 0.14. You can swap in any model that supports tools.

```python
import asyncio
import os
import requests
from llama_index.core.agent.workflow import FunctionAgent
from llama_index.llms.openai import OpenAI

def check_compatibility(accessory: str, device: str) -> dict:
    """Checks whether an accessory works with a specific device.

    Use exact product names or model numbers.
    """
    response = requests.post(
        "https://api.compatify.io/v1/query",
        headers={"Authorization": f"Bearer {os.environ['COMPATIFY_API_KEY']}"},
        json={"query": f"Does {accessory} work with {device}?"},
        timeout=30,
    )
    if response.status_code == 404:  # product not found
        return {"answer": "unknown"}
    response.raise_for_status()
    data = response.json()
    sure = (data.get("confidence") or 0) >= 0.7 and not data.get("under_review")
    if data.get("compatible") is None or not sure:
        return {"answer": "unknown"}
    return {
        "answer": "yes" if data["compatible"] else "no",
        "note": data.get("notes"),
        "source": data.get("source_name"),
        "checked_recently": data.get("freshness_status") == "fresh",
    }

agent = FunctionAgent(
    tools=[check_compatibility],
    llm=OpenAI(model="gpt-6.1-sol"),
    system_prompt=(
        "Before you recommend an accessory, check it with check_compatibility. "
        "Say yes or no first, then any limit in the note, then the source. "
        "If the answer is unknown, say it couldn't be confirmed. Don't guess."
    ),
)

async def main():
    response = await agent.run("Will HP 67XL ink work in my HP DeskJet 2755e?")
    print(response)

asyncio.run(main())
```

If LlamaIndex says it doesn't know your model, update `llama-index-llms-openai`. It keeps its own list of model names.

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
