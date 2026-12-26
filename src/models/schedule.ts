export const SCHEDULE_KEY = "schedule";
export type Period = "morning" | "afternoon" | "night";

export interface Schedule {
    id: string;
    name: string;
    date: string;
    hour: string;
}