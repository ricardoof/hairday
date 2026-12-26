import Text from "./text";
import TrashIcon from "../assets/icons/trash.svg?react";
import ButtonIcon from "./button-icon";
import type { Schedule } from "../models/schedule";
import useSchedules from "../hooks/use-schedules";

export default function ScheduleListItem({ schedule }: { schedule: Schedule }) {
    const { deleteSchedule } = useSchedules();

    return (
        <li className="flex justify-between">
            <div className="flex items-center gap-5">
                <Text className="text-md text-gray-200 font-bold">{schedule.hour}</Text>
                <Text className="text-md text-gray-200">{schedule.name}</Text>
            </div>
            <ButtonIcon icon={TrashIcon} onClick={() => deleteSchedule(schedule.id)} />
        </li>
    )
}