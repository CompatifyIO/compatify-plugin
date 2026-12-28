import { definePluginEntry } from "openclaw/plugin-sdk/plugin-entry";
import { check } from "./check.js";
import { readKey } from "./key.js";

export default definePluginEntry({
  id: "compatify",
  name: "Compatify",
  description:
    "Checks whether an accessory, part or refill works with a device or appliance: chargers, cases, ink, filters, coffee pods, mounts and more. If it can't confirm a match, it says so.",
  register(api) {
    api.registerTool({
      name: "compatify_check",
      label: "Check compatibility",
      description:
        "Checks whether an accessory, part or refill works with a device or appliance: chargers, cases, ink, filters, coffee pods, mounts and more. Use it when someone asks if something works with a product they name, and before you recommend or buy an accessory for one. Returns yes, no or unknown, with the source. Unknown means it couldn't be confirmed. It is not a no.",
      parameters: {
        type: "object",
        additionalProperties: false,
        required: ["accessory", "device"],
        properties: {
          accessory: {
            type: "string",
            minLength: 1,
            description: "The accessory, part or refill. Use the exact name or model number, for example HP 67XL ink.",
          },
          device: {
            type: "string",
            minLength: 1,
            description: "The device or appliance. Use the exact name or model number, for example HP DeskJet 2755e.",
          },
        },
      },
      resultContentSource: "network",
      async execute(_id, params, signal) {
        const key = readKey(api.pluginConfig);
        if (!key) {
          throw new Error("Compatify needs an API key. Get one at https://compatify.io/signup and save it as COMPATIFY_API_KEY.");
        }
        const result = await check(key, params.accessory.trim(), params.device.trim(), signal);
        return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }], details: result };
      },
    });
  },
});
