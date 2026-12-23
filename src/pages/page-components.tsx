import Button from "../components/button";
import Icon from "../components/icon";
import TrashIcon from "../assets/icons/trash.svg?react";
import CalendarBlankIcon from "../assets/icons/calendar-blank.svg?react";
import CaretDownIcon from "../assets/icons/caret-down.svg?react";
import CaretLeftIcon from "../assets/icons/caret-left.svg?react";
import CaretRightIcon from "../assets/icons/caret-right.svg?react";
import CloudSunIcon from "../assets/icons/cloud-sun.svg?react";
import MoonStarsIcon from "../assets/icons/moon-stars.svg?react";
import SunHorizonIcon from "../assets/icons/sun-horizon.svg?react";
import UserSquareIcon from "../assets/icons/user-square.svg?react";
import Text from "../components/text";
import ButtonIcon from "../components/button-icon";
import Input from "../components/input";
import TimeSelect from "../components/time-select";
import Header from "../core-components/header";

export default function PageComponents() {
    return (
        <div className="items-center justify-center grid gap-10">
            <Header />
            <div className="flex flex-col gap-1">
                <Text variant="title-lg">Olá mundo!</Text>
                <Text variant="title-md">Olá mundo!</Text>
                <Text variant="title-sm">Olá mundo!</Text>
                <Text variant="text-md">Olá mundo!</Text>
                <Text variant="text-sm">Olá mundo!</Text>
            </div>
            <div className="flex flex-col gap-4 w-80">
                <Button variant="primary">AGENDAR</Button>
                <Button disabled variant="primary">AGENDAR</Button>
            </div>

            <div className="flex gap-1">
                <Icon className="text-yellow" svg={CalendarBlankIcon} />
                <Icon className="text-yellow" svg={CaretDownIcon} />
                <Icon className="text-yellow" svg={CaretLeftIcon} />
                <Icon className="text-yellow" svg={CaretRightIcon} />
                <Icon className="text-yellow" svg={CloudSunIcon} />
                <Icon className="text-yellow" svg={MoonStarsIcon} />
                <Icon className="text-yellow" svg={SunHorizonIcon} />
                <Icon className="text-yellow" svg={TrashIcon} />
                <Icon className="text-yellow" svg={UserSquareIcon} />
            </div>

            <div>
                <ButtonIcon icon={TrashIcon} />
            </div>

            <div className="flex gap-1">
                <Input icon={UserSquareIcon} placeholder="NOME DO CLIENTE" />
                <Input type="date" icon={CalendarBlankIcon} iconRight={CaretDownIcon} />
            </div>

            <div className="flex gap-2">
                <TimeSelect value="9:00">9:00</TimeSelect>
                <TimeSelect value="9:15">9:15</TimeSelect>
                <TimeSelect disabled value="9:30">9:30</TimeSelect>
            </div>
        </div>
    )
}