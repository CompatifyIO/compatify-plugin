# Installing Compatify

Compatify is a hosted MCP server. There is nothing to download, build or run, and no API key.

Add this to the MCP settings file:

```json
{
  "mcpServers": {
    "compatify": {
      "type": "streamableHttp",
      "url": "https://mcp.compatify.io/mcp"
    }
  }
}
```

Then connect. A browser page opens to sign in with a Compatify account.

To test it, ask: "Does HP 67XL ink work in an HP DeskJet 2755e?" The answer should be yes, with HP named as the source.
