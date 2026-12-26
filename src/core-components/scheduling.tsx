import Input from "../components/input";
import Text from "../components/text";
import CalendarBlankIcon from "../assets/icons/calendar-blank.svg?react";
import CaretDownIcon from "../assets/icons/caret-down.svg?react";
import UserSquareIcon from "../assets/icons/user-square.svg?react";
import Header from "./header";
import TimeSelect from "../components/time-select";
import Button from "../components/button";
import { useState } from "react";
import useSchedules from "../hooks/use-schedules";

export default function Scheduling() {
    const [date, setDate] = useState("");
    const [hour, setHour] = useState("");
    const [name, setName] = useState("");
    const { schedules, createSchedule } = useSchedules();
    const bookedHours = schedules.filter((s) => s.date === date).map((s) => s.hour);

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        createSchedule({ date, hour, name });
        setHour("");
        setName("");
    }

    const periods = [
        { title: "Manhã", hours: ["09:00", "10:00", "11:00", "12:00"] },
        { title: "Tarde", hours: ["13:00", "14:00", "15:00", "16:00", "17:00", "18:00"] },
        { title: "Noite", hours: ["19:00", "20:00", "21:00"] },
    ];

    return (
        <section className="relative">
            <Header />
            <form onSubmit={handleSubmit} className="flex flex-col  bg-gray-700 w-lg rounded-xl p-20 m-3 gap-8">
                <div className="flex flex-col gap-3">
                    <Text className="text-gray-100" variant="title-lg">Agende um atendimento</Text>
                    <Text className="text-gray-300" variant="text-sm">Selecione data, horário e informe o nome do cliente para criar o agendamento</Text>
                </div>

                <div className="flex flex-col gap-2">
                    <Text className="text-gray-200" variant="title-md">Data</Text>
                    <Input
                        type="date"
                        value={date}
                        icon={CalendarBlankIcon}
                        iconRight={CaretDownIcon}
                        onChange={(e) => setDate(e.target.value)}
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <Text className="text-gray-200" variant="title-md">Horários</Text>

                    {periods.map((period) => (
                        <div key={period.title} className="flex flex-col gap-2">
                            <Text className="text-gray-300" variant="text-sm">{period.title}</Text>
                            <div className="flex flex-wrap gap-2">
                                {period.hours.map((time) => (
                                    <TimeSelect key={time} value={time} checked={hour === time} onChange={() => setHour(time)} disabled={bookedHours.includes(time)}>
                                        {time}
                                    </TimeSelect>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex flex-col gap-2">
                    <Text className="text-gray-200" variant="title-md">Cliente</Text>
                    <Input
                        icon={UserSquareIcon}
                        placeholder="Helena Souza"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>

                <Button
                    type="submit"
                    className="mt-4"
                    variant="primary"
                    disabled={!date || !hour || !name}
                >
                    Agendar
                </Button>
            </form>
        </section >
    )
}