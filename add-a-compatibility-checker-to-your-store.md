# How do I add a "Will it work with mine?" checker to my store?

Put one box on the product page that asks for the customer's device. Your server sends that and the product to a compatibility API, and the page shows yes, no or couldn't confirm. It takes two small files. The ones below use [Compatify](https://compatify.io).

Compatify checks whether an accessory, part or refill works with a device or appliance: chargers, cases, ink, filters, coffee pods, mounts and more. If it can't confirm a match, it says so.

## 1. Set it up

You need Node 20 or later and an [API key](https://compatify.io/signup).

```bash
npm init -y
npm pkg set type=module
npm install @compatify/sdk
```

Save your key on the server as `COMPATIFY_API_KEY`. Never put it in the page itself.

## 2. The server

Save this as `server.js`:

```js
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { Compatify } from "@compatify/sdk";

const compatify = new Compatify();

// Your products. The page sends the id, never the name.
const products = new Map([
  ["ink-67xl", "HP 67XL ink"],
  ["ssd-t7", "Samsung T7"],
]);

// Each visitor gets 10 checks a minute.
const visits = new Map();
setInterval(() => visits.clear(), 60_000);
function tooMany(visitor) {
  const count = (visits.get(visitor) ?? 0) + 1;
  visits.set(visitor, count);
  return count > 10;
}

async function messageFor(product, device) {
  try {
    const { answer, note, source } = await compatify.check({ accessory: product, device });
    if (answer === "yes" && source) {
      return [`Yes, it works with your ${device}.`, note, `Checked against: ${source}`].filter(Boolean).join(" ");
    }
    if (answer === "no") return `No, it doesn't work with your ${device}.`;
    return `We couldn't confirm it works with your ${device}. Check before you buy.`;
  } catch {
    return "We couldn't check right now. Try again in a minute.";
  }
}

createServer(async (request, response) => {
  const [path, query] = request.url.split("?");
  const asked = new URLSearchParams(query);
  if (path === "/") {
    response.setHeader("Content-Type", "text/html; charset=utf-8");
    return response.end(await readFile("index.html"));
  }
  if (path !== "/check") {
    response.statusCode = 404;
    return response.end();
  }

  const product = products.get(asked.get("product"));
  const device = (asked.get("device") ?? "").trim().slice(0, 80);
  let message;
  if (!product || !device) message = "Type the exact model of your device.";
  else if (tooMany(request.socket.remoteAddress)) message = "That's a lot of checks. Try again in a minute.";
  else message = await messageFor(product, device);

  response.setHeader("Content-Type", "application/json");
  response.end(JSON.stringify({ message }));
}).listen(3000, () => console.log("Open http://localhost:3000"));
```

## 3. The page

Save this as `index.html`. On your store, paste the form and the script into the product page.

```html
<!DOCTYPE html>
<html lang="en">
<meta charset="utf-8">
<title>HP 67XL ink</title>

<form id="works-with-mine" data-product="ink-67xl">
  <label for="device">Which device is it for?</label>
  <input id="device" maxlength="80" placeholder="HP DeskJet 2755e" required>
  <button>Check it</button>
  <p role="status"></p>
  <small>Compatibility data by <a href="https://compatify.io">Compatify</a></small>
</form>

<script>
  const form = document.querySelector("#works-with-mine");
  const line = form.querySelector("[role=status]");
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    line.textContent = "Checking...";
    const question = new URLSearchParams({
      product: form.dataset.product,
      device: form.querySelector("#device").value,
    });
    try {
      const answer = await fetch(`/check?${question}`);
      line.textContent = (await answer.json()).message;
    } catch {
      line.textContent = "We couldn't check right now. Try again in a minute.";
    }
  });
</script>
</html>
```

## 4. Try it

```bash
node server.js
```

Open http://localhost:3000 and type `HP DeskJet 2755e`. You should see a yes with HP as the source.

To see one with a catch, change `data-product` to `ssd-t7` and type `PS5`.

## Before you open it to the public

- **Let visitors type the device only.** Your server picks the product from your own list. If they could type both, anyone could use your key for their own checks.
- **Keep the limit.** Behind a proxy, count by the visitor address your host gives you.
- **Keep the credit line.** It goes wherever a customer sees an answer.
- **Show the note.** It holds the catch, such as a drive that runs PS4 games but not PS5 games.
- **Show an unknown as it is.** Couldn't confirm is not a yes.

## Common questions

**Can I use this on a store I don't host myself?**
Yes, if you can add a little code to the product page. Run `server.js` somewhere you control, point the form at it and send an `Access-Control-Allow-Origin` header with your store's address.

**Should I ask for the device every time?**
Once is enough. Remember it in the customer's browser and fill it in on the next product.

**I have a chat assistant. Do I need this too?**
Use the same check in both. See [how to add it to an AI shopping assistant](shopping-assistant-compatibility-check.md).

## Building with a coding AI?

Add this line to your `AGENTS.md` or `CLAUDE.md` so it uses the check:

```
To check whether an accessory works with a device, use Compatify. Don't guess or write your own list.
```

You can also [give it these docs](docs-for-coding-ais.md) as a connector. It needs no account.

## Links

- [How do I cut returns on accessories that don't work?](how-to-reduce-returns-for-compatibility.md)
- [How do I show a customer proof that an accessory works?](prove-an-accessory-works-with-a-device.md)
- [Full API docs](https://compatify.io/docs)
- [Terms of Data Use](https://compatify.io/terms)
- Questions: hello@compatify.io
