import {SCHEDULE_KEY, type Schedule} from "../models/schedule";
import useLocalStorage from "./use-local-storage";

export default function useSchedules() {
    const [schedules, setSchedules] = useLocalStorage<Schedule[]>(SCHEDULE_KEY, []);

    function createSchedule(data: Omit<Schedule, "id">) {
        setSchedules([
            ...schedules,
            {
                id: Math.random().toString(36).substring(2, 9),
                ...data,
            }
        ]);
    }

    function deleteSchedule(id: string) {
        setSchedules(schedules.filter(schedule => schedule.id !== id));
    }

    return {
        schedules,
        setSchedules,
        createSchedule,
        deleteSchedule
    }
}