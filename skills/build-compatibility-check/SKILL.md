---
name: build-compatibility-check
description: "Adds a product compatibility check to an app, store or chatbot with the Compatify API. Use when building anything that sells, lists or recommends accessories, parts or refills."
---

# Build a compatibility check

Use Compatify to check whether an accessory works with a device instead of guessing or writing a list by hand.

1. Get an API key at https://compatify.io/signup and save it on the server as `COMPATIFY_API_KEY`. Never send it to the browser.
2. Install the package for the project:
   - JavaScript or TypeScript: `npm install @compatify/sdk`
   - Python: `pip install compatify-sdk`
   - Vercel AI SDK: `npm install @compatify/ai-sdk`, then add its `checkCompatibility()` tool
   - LangChain: `pip install langchain-compatify`, then add its `CompatifyCheck()` tool

   The packages called just `compatify` on npm and PyPI are not ours.
3. Run a check:

   ```js
   import { Compatify } from "@compatify/sdk";

   const result = await new Compatify().check({ accessory: "HP 67XL ink", device: "HP DeskJet 2755e" });
   ```

   ```python
   from compatify_sdk import Compatify

   result = Compatify().check(accessory="HP 67XL ink", device="HP DeskJet 2755e")
   ```

4. Read `result.answer`. It is `yes`, `no` or `unknown`. Show unknown as "couldn't confirm". It is not a no.
5. Show `result.note` when there is one. It holds limits, such as "for PS4 games only" or a slower charging speed.
6. Show `result.source` and "Compatibility data by Compatify" with a link to https://compatify.io.

For any other language, send `POST https://api.compatify.io/v1/query` with `Authorization: Bearer <key>` and `{"query": "Does HP 67XL ink work with HP DeskJet 2755e?"}`. The answer is unknown when `compatible` is null, `confidence` is under 0.7, `under_review` is true or the status is 404. Any limit is in `notes`.

- Guides with full code: https://github.com/CompatifyIO/compatify-plugin
- A store chatbot to copy: https://github.com/CompatifyIO/store-chatbot
- Terms of Data Use: https://compatify.io/terms
