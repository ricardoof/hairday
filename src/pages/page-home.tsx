import Agenda from "../core-components/agenda";
import Scheduling from "../core-components/scheduling";

export default function PageHome() {
    return (
        <main className="flex bg-gray-800 min-h-screen gap-3 items-start justify-center">
            <Scheduling />
            <Agenda />
        </main>
    )
}