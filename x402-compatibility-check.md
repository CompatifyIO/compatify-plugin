# Give an agent with a wallet a compatibility check

Your agent can check whether an accessory, part or refill works with a device and pay for each answer as it goes. It needs no account and no API key. It pays in USDC with [x402](https://www.x402.org), an open standard that lets software pay over the web.

[Compatify](https://compatify.io) covers chargers, cases, ink, filters, coffee pods, mounts and more. If it can't confirm a match, it says so and doesn't charge.

## How it works

1. The agent sends its question with no key.
2. The API answers 402 with the price and where to pay.
3. The agent pays in USDC on Base, Polygon or Solana and sends the question again.
4. The answer comes back with the source it was checked against.

You only pay for a yes, a no or a list with something in it. Today's prices are at https://api.compatify.io/v1/pricing.

## If your assistant already has a wallet

Some assistants can pay with x402 on their own, such as one with the Coinbase Wallet connector. Tell it:

```
Ask Compatify if HP 67XL ink works with an HP DeskJet 2755e. Send a POST to https://api.compatify.io/v1/query with {"query": "Does HP 67XL ink work with HP DeskJet 2755e?"} and pay with x402. Show me the price before you pay.
```

## JavaScript

Runs on your server with Node 20 or later.

```bash
npm install @x402/fetch @x402/evm viem
```

Use a wallet that only holds a few dollars of USDC on Base. Save its private key on the server as `WALLET_PRIVATE_KEY` and never put it in your code.

```js
import { wrapFetchWithPaymentFromConfig } from "@x402/fetch";
import { ExactEvmScheme } from "@x402/evm";
import { privateKeyToAccount } from "viem/accounts";

const wallet = privateKeyToAccount(process.env.WALLET_PRIVATE_KEY);

const payingFetch = wrapFetchWithPaymentFromConfig(fetch, {
  schemes: [{ network: "eip155:8453", client: new ExactEvmScheme(wallet) }],
  spendControls: { maxAmountPerPayment: "$0.10" },
});

export async function checkCompatibility(product, device) {
  const response = await payingFetch("https://api.compatify.io/v1/query", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: `Does ${product} work with ${device}?` }),
  });
  if (response.status === 404) return { answer: "unknown" };
  if (!response.ok) throw new Error(`Couldn't check right now (${response.status})`);

  const { compatible, confidence, under_review, notes, source_name } = await response.json();
  if (typeof compatible !== "boolean" || confidence < 0.7 || under_review) return { answer: "unknown" };
  const note = notes?.replace(/^Compatify record:/, "").trim();
  return { answer: compatible ? "yes" : "no", source: source_name, note };
}

console.log(await checkCompatibility("HP 67XL ink", "HP DeskJet 2755e"));
```

## Python

```bash
pip install "x402[httpx,evm]" eth-account
```

```python
import asyncio
import os

from eth_account import Account
from x402 import SchemeRegistration, x402Client, x402ClientConfig
from x402.http.clients import x402HttpxClient
from x402.mechanisms.evm import EthAccountSigner
from x402.mechanisms.evm.exact import ExactEvmScheme

wallet = EthAccountSigner(Account.from_key(os.environ["WALLET_PRIVATE_KEY"]))

payer = x402Client.from_config(x402ClientConfig(
    schemes=[SchemeRegistration(network="eip155:8453", client=ExactEvmScheme(wallet))],
    spend_controls={"max_amount_per_payment": "$0.10"},
))


async def check_compatibility(product, device):
    async with x402HttpxClient(payer, timeout=30) as http:
        response = await http.post(
            "https://api.compatify.io/v1/query",
            json={"query": f"Does {product} work with {device}?"},
        )
    if response.status_code == 404:
        return {"answer": "unknown"}
    response.raise_for_status()

    data = response.json()
    if data.get("compatible") is None or (data.get("confidence") or 0) < 0.7 or data.get("under_review"):
        return {"answer": "unknown"}
    return {
        "answer": "yes" if data["compatible"] else "no",
        "source": data.get("source_name"),
        "note": (data.get("notes") or "").removeprefix("Compatify record:").strip(),
    }


print(asyncio.run(check_compatibility("HP 67XL ink", "HP DeskJet 2755e")))
```

## Good to know

- **Set a limit.** Both samples refuse to pay more than 10 cents for one check. Change that number if you need to.
- **Unknown isn't a no.** It means Compatify hasn't confirmed that pair. Tell the person instead of guessing.
- **Read the note.** A yes can have a limit. A Samsung T7 drive works with a PS5, but only for PS4 games.
- **Use the exact names.** A model number works best.
- **Don't use it for** medical devices, car seats or other safety gear. Answers are information, not a guarantee.

## Rather have an account?

Get an API key at https://compatify.io/signup and use the [package](check-accessory-compatibility.md), or connect your assistant to `https://mcp.compatify.io/mcp`. See the [setup steps](README.md#add-it).

## Links

- [How can an AI agent make sure a part works before it buys?](how-ai-agents-check-a-part-before-buying.md)
- [Product compatibility extension for UCP](ucp-compatibility.md)
- [Full API docs](https://compatify.io/docs)
- [Terms of Data Use](https://compatify.io/terms)
- Questions: hello@compatify.io
