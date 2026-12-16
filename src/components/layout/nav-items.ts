import {
    BarChart3,
    LayoutDashboard,
    LifeBuoy,
    Workflow,
    AtSign,
} from "lucide-react";

export const navItems = [
    {
        label: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
        key: "dashboard",
    },
    {
        label: "Automations",
        href: "/automations",
        icon: Workflow,
        key: "automations",
    },
    {
        label: "Metrics",
        href: "/metrics",
        icon: BarChart3,
        key: "metrics",
    },
    {
        label: "Instagram accounts",
        href: "/ig-accounts",
        icon: AtSign,
        key: "ig-accounts",
    },
    {
        label: "Contact us",
        href: "/contact-us",
        icon: LifeBuoy,
        key: "contact-us",
    },
];

export function isNavItemActive(pathname: string | null, href: string) {
    if (!pathname) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
}
