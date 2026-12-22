import { cva, type VariantProps } from "class-variance-authority";

export const iconVariants = cva("shrink-0", {
    variants: {
        size: {
            sm: "w-4 h-4",
            md: "w-5 h-5",
        },
    },
    defaultVariants: {
        size: "md",
    },
});

interface IconProps
    extends React.ComponentProps<"svg">,
    VariantProps<typeof iconVariants> {
    svg: React.FC<React.ComponentProps<"svg">>;
}

export default function Icon({ svg: SvgComponent, size, className, ...props }: IconProps) {
    return <SvgComponent className={iconVariants({ size, className })} {...props} />;
}