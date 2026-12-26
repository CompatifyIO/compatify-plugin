from collections.abc import Generator
from typing import Any

import requests
from dify_plugin import Tool
from dify_plugin.entities.tool import ToolInvokeMessage

MIN_CONFIDENCE = 0.7

PROBLEMS = {
    401: "Compatify didn't accept the API key. Check it in the plugin settings.",
    402: "This Compatify account has no checks left. Sign in to Compatify to add more.",
    429: "The Compatify limit was reached. Try again later.",
}


class CheckCompatibilityTool(Tool):
    def _invoke(self, tool_parameters: dict[str, Any]) -> Generator[ToolInvokeMessage]:
        accessory = (tool_parameters.get("accessory") or "").strip()
        device = (tool_parameters.get("device") or "").strip()
        if not accessory or not device:
            raise ValueError("Enter both an accessory and a device.")

        try:
            response = requests.post(
                "https://api.compatify.io/v1/query",
                headers={"Authorization": f"Bearer {self.runtime.credentials['api_key'].strip()}"},
                json={"query": f"Does {accessory} work with {device}?"},
                timeout=30,
            )
        except requests.RequestException as error:
            raise RuntimeError("Couldn't reach Compatify. Try again in a minute.") from error

        # 404 means the product isn't covered, so the answer is unknown.
        if response.status_code not in (200, 404):
            raise RuntimeError(
                PROBLEMS.get(
                    response.status_code,
                    f"Compatify returned status {response.status_code}. Try again in a minute.",
                )
            )
        data = response.json() if response.status_code == 200 else {}

        confidence = data.get("confidence") or 0
        confirmed = (
            isinstance(data.get("compatible"), bool)
            and confidence >= MIN_CONFIDENCE
            and not data.get("under_review")
        )
        answer = ("yes" if data["compatible"] else "no") if confirmed else "unknown"
        source = (data.get("source_name") or "") if confirmed else ""
        result = {
            "answer": answer,
            "source": source,
            "confidence": confidence,
            "last_verified_at": data.get("last_verified_at") or "",
            "checked_recently": data.get("freshness_status") == "fresh",
        }

        if answer == "yes":
            text = f"Yes. {accessory} works with {device}."
        elif answer == "no":
            text = f"No. {accessory} doesn't work with {device}."
        else:
            text = f"Couldn't confirm whether {accessory} works with {device}."
        if source:
            text += f" Source: {source}."

        yield self.create_text_message(text)
        yield self.create_json_message(result)
        for name, value in result.items():
            yield self.create_variable_message(name, value)
