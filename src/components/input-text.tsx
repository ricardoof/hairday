import { cx } from "class-variance-authority"
import { textVariants } from "./text";
import Icon from "./icon";
import UserSquareIcon from "../assets/icons/user-square.svg?react";

interface InputTextProps extends React.ComponentProps<"input"> { }

export default function InputText({ className, ...props }: InputTextProps) {
    return (
        <div className={cx(
            "flex items-center gap-2 px-3 py-3.5 w-full h-12 rounded-lg",
            "border border-gray-500 focus-within:border-yellow-dark",
            className
        )}>
            <Icon className="text-yellow" svg={UserSquareIcon} />
            <input className={cx(
                textVariants(),
                "flex-1 bg-transparent outline-none",
                "text-gray-200 placeholder:text-gray-400"
            )}
                {...props}
            />
        </div>
    );
}