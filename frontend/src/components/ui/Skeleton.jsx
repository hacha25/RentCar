import { cn } from "../../utils/cn";

export function Skeleton({ className }) {
    return (
        <div className={cn("animate-pulse bg-gray-200 rounded-md", className)} />
    );
}
