import Icon from "./icon";
import Text from "./text";
import ScheduleListItem from "./schedule-list-item";
import type { Schedule } from "../models/schedule";

interface ScheduleListProps {
    icon: React.ComponentProps<typeof Icon>["svg"];
    name: string;
    hour: string;
    schedules: Schedule[];
}

export default function ScheduleList({ icon, name, hour, schedules }: ScheduleListProps) {
    return (
        <div className="flex flex-col border border-gray-600 rounded-lg">
            <div className="flex w-full justify-between border-b border-b-gray-600 px-5 py-3">
                <div className="flex items-center gap-3">
                    <Icon className="text-yellow-dark" svg={icon} />
                    <Text className="text-gray-300" variant="text-sm">{name}</Text>
                </div>
                <Text className="text-gray-400" variant="text-sm">{hour}</Text>
            </div>

            <ul className="flex flex-col p-5">
                {schedules.length === 0 ? (
                    <li>
                        <Text className="text-sm text-gray-300">Você ainda não tem agendamentos cadastrados nesse período.</Text>
                    </li>
                ) : (
                    schedules.map((schedule) => (
                        <ScheduleListItem key={schedule.id} schedule={schedule} />
                    ))
                )}
            </ul>
        </div>
    )
}