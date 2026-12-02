import {
    Activity,
    ArrowUpRight,
    Bot,
    CircleDollarSign,
    Cloud,
    Code,
    Factory,
    GraduationCap,
    HeartPulse,
    Landmark,
    Layers,
    Lightbulb,
    ShieldCheck,
    ShoppingCart,
    Smartphone,
    Star,
    TrendingUp,
    Truck,
    Users,
    type LucideIcon,
    type LucideProps,
} from "lucide-react";
import type { IconName } from "@/types/home";

const icons: Record<IconName, LucideIcon> = {
    Activity,
    ArrowUpRight,
    Bot,
    CircleDollarSign,
    Cloud,
    Code,
    Factory,
    GraduationCap,
    HeartPulse,
    Landmark,
    Layers,
    Lightbulb,
    ShieldCheck,
    ShoppingCart,
    Smartphone,
    Star,
    TrendingUp,
    Truck,
    Users,
};

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
    const Component = icons[name];
    return <Component aria-hidden="true" {...props} />;
}