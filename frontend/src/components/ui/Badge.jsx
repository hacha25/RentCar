import { cn } from "../../utils/cn";

export function Badge({ children, variant = "default", className }) {
    const variants = {
        default: "bg-gray-100 text-gray-800",
        success: "bg-green-100 text-green-700",
        warning: "bg-yellow-100 text-yellow-700",
        danger: "bg-red-100 text-red-700",
        primary: "bg-primary-100 text-primary-700"
    };

    return (
        <span
            className={cn(
                "px-2.5 py-0.5 rounded-full text-xs font-semibold inline-flex items-center gap-1",
                variants[variant] || variants.default,
                className
            )}
        >
            {children}
        </span>
    );
}
