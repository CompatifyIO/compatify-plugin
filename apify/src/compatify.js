const API_URL = "https://api.compatify.io/v1/query";
const MIN_CONFIDENCE = 0.7;
const TIMEOUT = 30_000;

const clean = (text) => text.replaceAll("?", " ").replace(/\s+/g, " ").trim();
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function ask(accessory, device) {
    try {
        return await fetch(API_URL, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${process.env.COMPATIFY_API_KEY}`,
                "Content-Type": "application/json",
                "User-Agent": "compatify-apify/1.0.0",
            },
            body: JSON.stringify({ query: `Does ${clean(accessory)} work with ${clean(device)}?` }),
            signal: AbortSignal.timeout(TIMEOUT),
        });
    } catch {
        return new Response(null, { status: 503 });
    }
}

/** Checks one pair. Throws when Compatify can't be asked right now. */
export async function check(accessory, device) {
    let response = await ask(accessory, device);
    if (response.status === 429 || response.status >= 500) {
        const wait = Number(response.headers.get("retry-after")) || 5;
        await sleep(Math.min(wait, 60) * 1000);
        response = await ask(accessory, device);
    }

    // A 404 means one of the two isn't on file yet, so the answer is unknown.
    if (!response.ok && response.status !== 404) {
        throw new Error(`Compatify answered with status ${response.status}.`);
    }
    const data = response.ok ? await response.json() : {};

    // Only a confirmed answer with a source counts.
    const confirmed =
        typeof data.compatible === "boolean" &&
        data.confidence >= MIN_CONFIDENCE &&
        !data.under_review &&
        Boolean(data.source_name);
    if (!confirmed) return { answer: "unknown", note: null, source: null, lastChecked: null };

    const note = (data.notes ?? "").replace(/^Compatify record:/, "").trim();
    return {
        answer: data.compatible ? "yes" : "no",
        // A few notes hold internal codes. Those help nobody, so they're left out.
        note: note && !/\w_\w/.test(note) ? note : null,
        source: data.source_name.replace(/^manufacturer spec,\s*/i, ""),
        lastChecked: data.last_verified_at ?? null,
    };
}
