import { Actor, log } from "apify";

import { check } from "./compatify.js";

const EVENT = "confirmed-answer";

await Actor.init();

const { checks = [] } = (await Actor.getInput()) ?? {};
const pairs = checks.filter(({ accessory, device }) => accessory?.trim() && device?.trim());
if (!pairs.length) await Actor.fail("Add at least one accessory and one device.");

// Apify can move a run to another server. What's done is saved, so nothing is checked or charged twice.
const progress = await Actor.useState("PROGRESS", { done: 0, yes: 0, no: 0, unknown: 0 });
const summary = () =>
    `${progress.done} of ${pairs.length} checked: ${progress.yes} yes, ${progress.no} no, ${progress.unknown} unknown.`;

while (progress.done < pairs.length) {
    // Stop before asking when the most you allowed for this run is used up.
    if (Actor.getChargingManager().calculateMaxEventChargeCountWithinLimit(EVENT) < 1) {
        await Actor.exit(`${summary()} Stopped at the most you allowed for this run.`);
    }

    const { accessory, device } = pairs[progress.done];
    let result;
    try {
        result = await check(accessory, device);
    } catch (error) {
        log.error(error.message);
        await Actor.fail(`${summary()} Compatify can't check right now, so the rest wasn't charged. Try again later.`);
    }

    // You pay for a yes or a no. An unknown is free.
    const line = { accessory, device, ...result };
    if (result.answer === "unknown") await Actor.pushData(line);
    else await Actor.pushData(line, EVENT);

    progress.done += 1;
    progress[result.answer] += 1;
    await Actor.setStatusMessage(summary());
}

await Actor.exit(summary());
