import { cva, type VariantProps } from "class-variance-authority"

export const timeSelectVariants = cva(`
    flex items-center justify-center cursor-pointer 
    bg-gray-600 border border-gray-500 rounded-lg hover:bg-gray-500 text-gray-200
    has-checked:border-yellow has-checked:text-yellow
    `, {
    variants: {
        size: {
            md: "w-20 h-10",
        },
        disabled: {
            true: "pointer-events-none bg-gray-600 border-gray-500 text-gray-500"
        }
    },
    defaultVariants: {
        size: "md",
        disabled: false
    },
});

interface TimeSelectProps
    extends VariantProps<typeof timeSelectVariants>,
    Omit<React.ComponentProps<"input">, "size" | "disabled"> {
    children: React.ReactNode;
}

export default function TimeSelect({
    size,
    disabled,
    className,
    children,
    ...props
}: TimeSelectProps) {
    return (
        <label className={timeSelectVariants({
            size,
            disabled,
            className
        })}
        >
            <input
                type="radio"
                name="time"
                className="sr-only"
                disabled={disabled ?? false}
                {...props}
            />
            {children}
        </label>
    );
}