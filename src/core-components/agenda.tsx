import Input from "../components/input";
import Text from "../components/text";
import CalendarBlankIcon from "../assets/icons/calendar-blank.svg?react";
import CaretDownIcon from "../assets/icons/caret-down.svg?react";
import SunHorizonIcon from "../assets/icons/sun-horizon.svg?react";
import MoonStarsIcon from "../assets/icons/moon-stars.svg?react";
import CloudSunIcon from "../assets/icons/cloud-sun.svg?react";
import ScheduleList from "../components/schedule-list";
import useSchedules from "../hooks/use-schedules";
import { useState } from "react";
import { getPeriod } from "../helpers/utils";

export default function Agenda() {
    const [date, setDate] = useState("");
    const { schedules } = useSchedules();

    const daySchedules = schedules.filter((s) => s.date === date);
    const morning = daySchedules.filter((s) => getPeriod(s.hour) === "morning");
    const afternoon = daySchedules.filter((s) => getPeriod(s.hour) === "afternoon");
    const night = daySchedules.filter((s) => getPeriod(s.hour) === "night");

    return (
        <section className="flex flex-col justify-center gap-8 px-28 py-20 m-3">
            <div className="flex items-center justify-between w-full gap-3">
                <div className="flex flex-col gap-3 mr-3 w-130">
                    <Text className="text-gray-100" variant="title-lg">Sua agenda</Text>
                    <Text className="text-gray-300" variant="text-sm">Consulte os seus cortes de cabelo agendados por dia</Text>
                </div>
                <div className="w-46 shrink-0">
                    <Input
                        type="date"
                        icon={CalendarBlankIcon}
                        iconRight={CaretDownIcon}
                        onChange={(e) => setDate(e.target.value)}
                    />
                </div>
            </div>

            <div className="flex flex-col gap-3">
                <ScheduleList
                    icon={SunHorizonIcon}
                    name="Manhã"
                    hour="09h - 12h"
                    schedules={morning}
                />
                <ScheduleList
                    icon={CloudSunIcon}
                    name="Tarde"
                    hour="13h - 18h"
                    schedules={afternoon}
                />
                <ScheduleList
                    icon={MoonStarsIcon}
                    name="Noite"
                    hour="19h - 21h"
                    schedules={night}
                />
            </div>
        </section>
    )
}