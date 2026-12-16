"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Logo } from "@/components/brand/logo";
import { ProfileAvatar } from "@/components/dashboard/profile-avatar";
import { useUserData } from "@/hooks/user.hooks";
import { cn } from "@/lib/utils";

import { CreateAutomationButton } from "../automation/create-automation-button";
import { isNavItemActive, navItems } from "./nav-items";

interface AppSidebarProps {
    className?: string;
    onNavigate?: () => void;
    /** Icon-only rail, used inside the automation editor to give it room. */
    collapsed?: boolean;
}

/** The navy rail: navigation, the one creation action, and the signed-in user. */
export function AppSidebar({ className, onNavigate, collapsed = false }: AppSidebarProps) {
    const pathname = usePathname();
    const { data: user } = useUserData();
    const isAdmin = user?.role === "ADMIN";

    return (
        <aside
            className={cn(
                "flex h-full flex-col bg-rail pb-4 pt-5 text-rail-text",
                collapsed ? "w-16 items-center px-2" : "w-64 px-3",
                className
            )}
        >
            <div className={collapsed ? "" : "px-2.5"}>
                <Logo tone="light" href="/dashboard" size={30} showWordmark={!collapsed} />
            </div>

            <nav aria-label="Main" className={cn("mt-8 flex flex-col gap-0.5", collapsed && "items-center")}>
                {navItems.filter((item) => !item.adminOnly || isAdmin).map((item) => {
                    const Icon = item.icon;
                    const isActive = isNavItemActive(pathname, item.href);

                    return (
                        <Link
                            key={item.key}
                            href={item.href}
                            onClick={onNavigate}
                            aria-current={isActive ? "page" : undefined}
                            aria-label={collapsed ? item.label : undefined}
                            title={collapsed ? item.label : undefined}
                            className={cn(
                                "group flex items-center rounded-[10px] text-sm font-medium transition-colors duration-150",
                                collapsed ? "h-10 w-10 justify-center" : "gap-3 px-2.5 py-2.5",
                                isActive
                                    ? "bg-rail-raised text-white"
                                    : "hover:bg-rail-raised/60 hover:text-white"
                            )}
                        >
                            <Icon
                                aria-hidden
                                className={cn(
                                    "h-[18px] w-[18px] shrink-0 transition-colors",
                                    isActive ? "text-accent" : "text-rail-text group-hover:text-white"
                                )}
                            />
                            {!collapsed && item.label}
                        </Link>
                    );
                })}
            </nav>

            <div className={cn("mt-auto flex flex-col gap-4", collapsed ? "items-center" : "")}>
                {collapsed ? (
                    <CreateAutomationButton variant="accent" size="icon" label="" ariaLabel="New automation" />
                ) : (
                    <CreateAutomationButton variant="accent" className="w-full" />
                )}

                <div className={cn("border-t border-white/10 pt-4", collapsed && "w-full")}>
                    <ProfileAvatar compact={collapsed} />
                </div>
            </div>
        </aside>
    );
}
