import Input from "../components/input";
import Text from "../components/text";
import CalendarBlankIcon from "../assets/icons/calendar-blank.svg?react";
import CaretDownIcon from "../assets/icons/caret-down.svg?react";
import UserSquareIcon from "../assets/icons/user-square.svg?react";
import Header from "./header";
import TimeSelect from "../components/time-select";
import Button from "../components/button";

export default function Scheduling() {
    return (
        <section className="relative">
            <Header />
            <div className="flex flex-col  bg-gray-700 w-lg rounded-xl p-20 m-3 gap-8">
                <div className="flex flex-col gap-3">
                    <Text className="text-gray-100" variant="title-lg">Agende um atendimento</Text>
                    <Text className="text-gray-300" variant="text-sm">Selecione data, horário e informe o nome do cliente para criar o agendamento</Text>
                </div>

                <div className="flex flex-col gap-2">
                    <Text className="text-gray-200" variant="title-md">Data</Text>
                    <Input type="date" icon={CalendarBlankIcon} iconRight={CaretDownIcon} />
                </div>

                <div className="flex flex-col gap-2">
                    <Text className="text-gray-200" variant="title-md">Horários</Text>

                    <Text className="text-gray-300" variant="text-sm">Manhã</Text>
                    <div className="flex flex-wrap gap-2">
                        <TimeSelect value="9:00">9:00</TimeSelect>
                        <TimeSelect value="10:00">10:00</TimeSelect>
                        <TimeSelect value="11:00">11:00</TimeSelect>
                        <TimeSelect value="12:00">12:00</TimeSelect>
                    </div>

                    <Text className="text-gray-300" variant="text-sm">Tarde</Text>
                    <div className="flex flex-wrap gap-2">
                        <TimeSelect value="13:00">13:00</TimeSelect>
                        <TimeSelect value="14:00">14:00</TimeSelect>
                        <TimeSelect value="15:00">15:00</TimeSelect>
                        <TimeSelect value="16:00">16:00</TimeSelect>
                        <TimeSelect value="17:00">17:00</TimeSelect>
                        <TimeSelect value="18:00">18:00</TimeSelect>
                    </div>

                    <Text className="text-gray-300" variant="text-sm">Noite</Text>
                    <div className="flex flex-wrap gap-2">
                        <TimeSelect value="19:00">19:00</TimeSelect>
                        <TimeSelect value="20:00">20:00</TimeSelect>
                        <TimeSelect value="21:00">21:00</TimeSelect>
                    </div>
                </div>

                <div className="flex flex-col gap-2">
                    <Text className="text-gray-200" variant="title-md">Cliente</Text>
                    <Input icon={UserSquareIcon} placeholder="Helena Souza" />
                </div>

                <Button className="mt-4" variant="primary">Agendar</Button>
            </div>
        </section>
    )
}