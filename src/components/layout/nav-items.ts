import {
    BarChart3,
    CreditCard,
    ShieldCheck,
    LayoutDashboard,
    LifeBuoy,
    Workflow,
    AtSign,
    ImagePlus,
} from "lucide-react";

export const navItems: {
    label: string;
    href: string;
    icon: typeof BarChart3;
    key: string;
    /** Shown only to users with the ADMIN role. */
    adminOnly?: boolean;
}[] = [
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
        label: "Posts",
        href: "/posts",
        icon: ImagePlus,
        key: "posts",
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
        label: "Plan & billing",
        href: "/billing",
        icon: CreditCard,
        key: "billing",
    },
    {
        label: "Admin",
        href: "/admin",
        icon: ShieldCheck,
        key: "admin",
        adminOnly: true,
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
