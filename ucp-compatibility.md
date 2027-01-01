# Product compatibility extension for UCP

UCP, the Universal Commerce Protocol, is the open standard that lets AI agents shop at online stores. An agent can search a store, fill a cart and pay. It has no field yet for the question people ask first: "Will this work with mine?"

This extension adds one. The agent says what the customer already has. The store answers yes, no or unknown for each product and names its source.

Any store or agent can use it. The answers can come from any source the store trusts.

| | |
| --- | --- |
| Name | `io.compatify.shopping.compatibility` |
| Version | 2027-01-01 |
| Works with | UCP 2026-08-25 or later, in catalog search, catalog lookup and checkout |
| Schema | https://shopping.compatify.io/ucp/2027-01-01/compatibility.json |

## How it works

A customer asks an agent for ink for an HP DeskJet 2755e. The agent searches the store and adds one field:

```json
{
  "query": "black ink",
  "compatify_works_with": { "name": "HP DeskJet 2755e" }
}
```

Each variant in the results comes back with an answer:

```json
"compatify_compatibility": {
  "answer": "yes",
  "device": "HP DeskJet 2755e",
  "source": "HP 67XL ink product page",
  "checked_at": "2026-12-09T03:00:08Z",
  "credit": {
    "text": "Compatibility data by Compatify",
    "url": "https://compatify.io"
  }
}
```

| Field | What it holds |
| --- | --- |
| `answer` | `yes`, `no` or `unknown` |
| `device` | The exact product the answer is about |
| `note` | Anything the customer should know, such as "for PS4 games only" |
| `source` | Where it was checked. Required for a yes or a no |
| `checked_at` | When the source was last checked |
| `receipt_url` | A page that shows the answer and where it came from |
| `credit` | Who to credit for the answer |

`answer` and `device` are always there. The rest are sent when the store has them.

## Before the customer pays

The same two fields work on each line in checkout. If the answer is no, the store adds a warning, which UCP agents have to show:

```json
{
  "type": "warning",
  "code": "compatify_does_not_work",
  "path": "$.line_items[0]",
  "content": "DualSense controller doesn't work with Xbox Series X."
}
```

The warning doesn't block the order. The customer decides.

An answer from search doesn't carry over to checkout. The agent sends the device again on each line and the store answers again.

## Rules for stores

1. Answer only for the exact product named. Never use the answer for a similar one. If you can't tell which product it is, answer `unknown`.
2. Name your source with every yes and no.
3. If a yes has a limit, put it in `note`.
4. Give each variant its own answer. One size of a case can work when another doesn't.
5. Keep returning products with a no or an unknown. The agent needs to see them to explain the answer.

## Rules for agents

1. Send the exact name or model number. If the customer says "my iPhone", ask which one.
2. Treat `unknown` as not confirmed. It isn't a no, and a missing answer isn't a yes.
3. Compare `device` with what the customer said. If it's a different product, don't use the answer.
4. Show the `note`, the `source` and the `credit` with the answer.
5. If the customer changes the device or the product, ask again.

An answer is information, not a guarantee. Don't use it for medical devices, car seats or other safety products.

## Turn it on

Stores and agents both list it in their UCP profile. If only one side does, everything else in UCP works as before.

```json
"io.compatify.shopping.compatibility": [
  {
    "version": "2027-01-01",
    "spec": "https://compatifyio.github.io/compatify-plugin/ucp-compatibility.html",
    "schema": "https://shopping.compatify.io/ucp/2027-01-01/compatibility.json",
    "extends": [
      "dev.ucp.shopping.catalog.search",
      "dev.ucp.shopping.catalog.lookup",
      "dev.ucp.shopping.checkout"
    ]
  }
]
```

List only the parts of UCP you support under `extends`.

## Get the answers from Compatify

Runs on your server with Node 20 or later. Get a key at https://compatify.io/signup and save it as `COMPATIFY_API_KEY`.

```bash
npm install @compatify/sdk
```

```js
import { Compatify } from "@compatify/sdk";

const compatify = new Compatify();

export async function compatibility(product, device) {
  const { answer, note, source, lastVerifiedAt } = await compatify.check({ accessory: product, device });
  if (answer === "unknown" || !source) return { answer: "unknown", device };
  return {
    answer,
    device,
    source,
    ...(note && { note }),
    ...(lastVerifiedAt && { checked_at: lastVerifiedAt }),
    credit: { text: "Compatibility data by Compatify", url: "https://compatify.io" },
  };
}
```

You can keep an answer for up to 24 hours for the customer who asked. See the [Terms of Data Use](https://compatify.io/terms).

## Who runs it

Compatify wrote this extension and keeps it up to date. It's a vendor extension, not part of the core UCP standard. A change that would break your setup gets a new version at its own address.

Anyone can use it under the [MIT License](https://github.com/CompatifyIO/compatify-plugin/blob/main/LICENSE). Answers that come from Compatify are covered by the [Terms of Data Use](https://compatify.io/terms).

Questions: hello@compatify.io
