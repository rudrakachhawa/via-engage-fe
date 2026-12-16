"use client";

import { usePathname } from "next/navigation";

import { AppSidebar } from "./app-sidebar";
import { AppTopbar } from "./app-topbar";
import { UsageBanner } from "@/components/billing/usage-banner";

interface AppShellProps {
    children: React.ReactNode;
}

export function AppShell({
    children,
}: AppShellProps) {
    const pathname = usePathname();

    const isAutomationDetailPage =
        /^\/automations\/[^/]+$/.test(
            pathname
        );

    return (
        <div className="min-h-screen bg-background">
            <AppSidebar
                collapsed={isAutomationDetailPage}
                className="fixed inset-y-0 left-0 z-30 hidden lg:flex"
            />

            <div className={`flex min-h-screen flex-col ${isAutomationDetailPage ? "lg:pl-16" : "lg:pl-64"}`}>
                <AppTopbar />
                <UsageBanner />

                <main className="flex-1">
                    {isAutomationDetailPage ? (
                        children
                    ) : (
                        <div className="mx-auto w-full max-w-[1180px] px-4 py-8 md:px-8 md:py-10">
                            {children}
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}
