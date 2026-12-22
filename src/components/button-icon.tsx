import { cva, type VariantProps } from "class-variance-authority";
import Icon from "./icon";

export const buttonIconVariants = cva(`
    flex items-center justify-center cursor-pointer
`, {
    variants: {
        variant: {
            primary: "bg-transparent text-yellow hover:text-yellow-dark",
        },
        size: { md: "w-8 h-8" },
    },
    defaultVariants: { variant: "primary", size: "md" },
});

interface ButtonIconProps
    extends VariantProps<typeof buttonIconVariants>,
    Omit<React.ComponentProps<"button">, "size"> {
    icon: React.ComponentProps<typeof Icon>["svg"];
}

export default function ButtonIcon({
    variant,
    size,
    className,
    icon,
    ...props
}: ButtonIconProps) {
    return (
        <button className={buttonIconVariants({
            variant,
            size,
            className
        })}
            {...props}
        >
            <Icon size="md" svg={icon} />
        </button>
    )
}