import Icon from "./icon";
import Text from "./text";
import ScheduleListItem from "./schedule-list-item";

interface ScheduleListProps {
    icon: React.ComponentProps<typeof Icon>["svg"];
    name: string;
    hour: string;
}

export default function ScheduleList({ icon, name, hour }: ScheduleListProps) {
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
                <li>
                    <Text className="text-sm text-gray-300">Nenhum agendamento para este período</Text>
                    <ScheduleListItem name="Ricardo" hour="09:00" />
                </li>
            </ul>
        </div>
    )
}