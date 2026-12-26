import type { Period } from "../models/schedule";

export function getPeriod(hour: string): Period {
    const h = Number(hour.split(":")[0]);
    if (h < 13) return "morning";
    if (h < 19) return "afternoon";
    return "night";
}