import Logo from "../assets/images/logo.svg?react";

export default function Header() {
    return (
        <header className="flex items-center justify-center w-33.5 h-14 bg-gray-600 rounded-br-xl absolute top-0 left-0">
            <Logo />
        </header>
    )
}