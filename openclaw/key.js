// The key comes from the plugin's settings, or from COMPATIFY_API_KEY.
export function readKey(config) {
  const fromConfig = typeof config?.apiKey === "string" ? config.apiKey.trim() : "";
  return fromConfig || (process.env.COMPATIFY_API_KEY ?? "").trim();
}
