import Input from "../components/input";
import Text from "../components/text";
import CalendarBlankIcon from "../assets/icons/calendar-blank.svg?react";
import CaretDownIcon from "../assets/icons/caret-down.svg?react";
import SunHorizonIcon from "../assets/icons/sun-horizon.svg?react";
import MoonStarsIcon from "../assets/icons/moon-stars.svg?react";
import CloudSunIcon from "../assets/icons/cloud-sun.svg?react";
import ScheduleList from "../components/schedule-list";

export default function Agenda() {
    return (
        <section className="flex flex-col justify-center gap-8 px-28 py-20">
            <div className="flex items-center justify-between w-full gap-3">
                <div className="flex flex-col gap-1 mr-3 w-130">
                    <Text className="text-gray-100" variant="title-lg">Sua agenda</Text>
                    <Text className="text-gray-300" variant="text-sm">Consulte os seus cortes de cabelo agendados por dia</Text>
                </div>
                <div className="w-46 shrink-0">
                    <Input type="date" icon={CalendarBlankIcon} iconRight={CaretDownIcon} />
                </div>
            </div>

            <div className="flex flex-col gap-3">
                <ScheduleList icon={SunHorizonIcon} name="Manhã" hour="09h - 12h" />
                <ScheduleList icon={CloudSunIcon} name="Tarde" hour="13h - 18h" />
                <ScheduleList icon={MoonStarsIcon} name="Noite" hour="19h - 21h" />
            </div>
        </section>
    )
}