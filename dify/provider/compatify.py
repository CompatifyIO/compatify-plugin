from typing import Any

import requests
from dify_plugin import ToolProvider
from dify_plugin.errors.tool import ToolProviderCredentialValidationError


class CompatifyProvider(ToolProvider):
    def _validate_credentials(self, credentials: dict[str, Any]) -> None:
        api_key = (credentials.get("api_key") or "").strip()
        if not api_key:
            raise ToolProviderCredentialValidationError("Enter your Compatify API key.")
        try:
            response = requests.get(
                "https://api.compatify.io/v1/devices",
                headers={"Authorization": f"Bearer {api_key}"},
                params={"q": "iPhone", "limit": 1},
                timeout=15,
            )
        except requests.RequestException as error:
            raise ToolProviderCredentialValidationError(
                "Couldn't reach Compatify. Try again in a minute."
            ) from error
        if response.status_code in (401, 403):
            raise ToolProviderCredentialValidationError(
                "Compatify didn't accept this key. Check that you copied all of it."
            )
        if response.status_code != 200:
            raise ToolProviderCredentialValidationError(
                f"Compatify returned status {response.status_code}. Try again in a minute."
            )
