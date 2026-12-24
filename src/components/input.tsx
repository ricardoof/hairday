import { useRef } from "react";
import { cx } from "class-variance-authority";
import { textVariants } from "./text";
import Icon from "./icon";

interface InputProps extends Omit<React.ComponentProps<"input">, "ref"> {
    icon: React.ComponentProps<typeof Icon>["svg"];
    iconRight?: React.ComponentProps<typeof Icon>["svg"];
}

export default function Input({ icon, iconRight, className, ...props }: InputProps) {
    const inputRef = useRef<HTMLInputElement>(null);

    return (
        <div className={cx(
            "flex items-center gap-2 px-3 py-3.5 w-full h-12 rounded-lg",
            "border border-gray-500 focus-within:border-yellow-dark",
            className
        )}>
            <Icon className="text-yellow" svg={icon} />
            <input
                ref={inputRef}
                className={cx(
                    textVariants(),
                    "flex-1 min-w-0 bg-transparent outline-none",
                    "text-gray-200 placeholder:text-gray-400",
                    "[&::-webkit-calendar-picker-indicator]:hidden scheme-dark"
                )}
                {...props}
            />
            {iconRight && (
                <button
                    type="button"
                    onClick={() => inputRef.current?.showPicker()}
                    className="cursor-pointer text-gray-300 ml-2"
                >
                    <Icon svg={iconRight} />
                </button>
            )}
        </div>
    );
}