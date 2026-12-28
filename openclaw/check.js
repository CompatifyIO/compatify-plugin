const API_URL = "https://api.compatify.io/v1/query";
const MIN_CONFIDENCE = 0.7;

const PROBLEMS = {
  401: "Compatify didn't accept the API key. Check COMPATIFY_API_KEY.",
  402: "This Compatify account needs a payment method. See https://compatify.io.",
  403: "Compatify didn't accept the API key. Check COMPATIFY_API_KEY.",
  429: "Compatify's limit for this key was reached. Try again later.",
};

// Asks Compatify about one accessory and one device. Only the two names are sent.
export async function check(key, accessory, device, signal) {
  const timeout = AbortSignal.timeout(30_000);
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query: `Does ${accessory} work with ${device}?` }),
    signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
  });

  // 404 means one of the products isn't on file, so the answer is unknown.
  if (response.status === 404) return { answer: "unknown", accessory, device };
  if (!response.ok) {
    throw new Error(PROBLEMS[response.status] ?? `Compatify returned an error (${response.status}). Try again later.`);
  }

  const data = await response.json();
  const sure =
    typeof data.compatible === "boolean" &&
    (data.confidence ?? 0) >= MIN_CONFIDENCE &&
    data.under_review !== true;
  if (!sure) return { answer: "unknown", accessory, device };

  return {
    answer: data.compatible ? "yes" : "no",
    accessory,
    device,
    source: data.source_name ?? null,
    lastVerifiedAt: data.last_verified_at ?? null,
  };
}
