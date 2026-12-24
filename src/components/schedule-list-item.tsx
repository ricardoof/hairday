import Text from "./text";
import TrashIcon from "../assets/icons/trash.svg?react";
import ButtonIcon from "./button-icon";

interface ScheduleListItemProps {
    name: string;
    hour: string;
}

export default function ScheduleListItem({ name, hour }: ScheduleListItemProps) {
    return (
        <li className="flex justify-between">
            <div className="flex items-center gap-5">
                <Text className="text-md text-gray-200 font-bold">{hour}</Text>
                <Text className="text-md text-gray-200">{name}</Text>
            </div>
            <ButtonIcon icon={TrashIcon} />
        </li>
    )
}