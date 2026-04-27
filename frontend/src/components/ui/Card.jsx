import { cn } from "../../utils/cn";

export function Card({ children, className }) {
    return (
        <div className={cn("bg-surface border border-border rounded-2xl shadow-sm text-text overflow-hidden", className)}>
            {children}
        </div>
    );
}

export function CardHeader({ children, className }) {
    return <div className={cn("px-6 py-5 border-b border-border", className)}>{children}</div>;
}

export function CardContent({ children, className }) {
    return <div className={cn("p-6", className)}>{children}</div>;
}

export function CardFooter({ children, className }) {
    return <div className={cn("px-6 py-4 border-t border-border bg-surface-muted", className)}>{children}</div>;
}
