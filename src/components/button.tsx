import { cva, type VariantProps } from "class-variance-authority"
import type Icon from "./icon";
import Text from "./text";

export const buttonVariants = cva(
    `
    flex items-center justify-center cursor-pointer rounded-lg
    `, {
    variants: {
        variant: {
            primary: "bg-yellow border border-yellow hover:border-yellow-light",
        },
        size: {
            md: "h-14 py-4",
        },
        disabled: {
            true: "bg-yellow opacity-30 pointer-events-none group"
        },
        handling: {
            true: "pointer-events-none"
        }
    },
    defaultVariants: {
        variant: "primary",
        size: "md",
        disabled: false
    }
});

export const buttonTextVariants = cva("", {
    variants: {
        variant: {
            primary: "text-gray-900 text-title-sm font-bold",
        },
    },
    defaultVariants: {
        variant: "primary",
    },
});

interface ButtonProps
    extends Omit<React.ComponentProps<"button">, "size" | "disabled">,
    VariantProps<typeof buttonVariants> {
    icon?: React.ComponentProps<typeof Icon>["svg"];
}

export default function Button({
    variant,
    size,
    disabled,
    className,
    children,
    icon,
    ...props
}: ButtonProps) {
    return (
        <button className={buttonVariants({
            variant,
            size,
            disabled
        })}
            {...props}
        >
            <Text variant="text-md" className={buttonTextVariants({ variant })}>
                {children}
            </Text>
        </button>
    );
}