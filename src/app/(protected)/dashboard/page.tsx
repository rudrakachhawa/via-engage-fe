"use client";

import Link from "next/link";
import { ArrowRight, LifeBuoy } from "lucide-react";

import { CreateAutomationButton } from "@/components/automation/create-automation-button";
import { RecentAutomations } from "@/components/dashboard/recent-automations";
import { SetupProgress } from "@/components/dashboard/setup-progress";
import { ConnectedAccountsCard } from "@/components/dashboard/connected-accounts-card";
import { PageHeader } from "@/components/layout/page-header";
import { useAutomations } from "@/hooks/automation.hooks";
import { useUserData } from "@/hooks/user.hooks";
import { useUserState } from "@/store/hooks";

function greeting() {
  const hour = new Date().getHours();
  if (hour < 5) return "Still up";
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export default function DashboardPage() {
  const { name } = useUserState();
  const { data: userData } = useUserData();
  const { data: automations, status } = useAutomations();

  const accounts = Array.isArray(userData?.instaAccounts) ? userData.instaAccounts : [];
  const list: { isActive?: boolean }[] = Array.isArray(automations) ? automations : [];
  const liveCount = list.filter((a) => a.isActive).length;

  const setupDone = accounts.length > 0 && list.length > 0;
  const firstName = name?.split(" ")[0];

  const summary =
    status === "pending"
      ? "Checking on your automations…"
      : list.length === 0
        ? "Nothing is being watched yet. Connect Instagram and create an automation to get started."
        : `${liveCount} of ${list.length} automation${list.length === 1 ? " is" : "s are"} live${accounts.length ? ` across ${accounts.length} Instagram account${accounts.length === 1 ? "" : "s"}` : ""}.`;

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title={`${greeting()}${firstName ? `, ${firstName}` : ""}`}
        description={summary}
        actions={setupDone ? <CreateAutomationButton /> : undefined}
      />

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="flex min-w-0 flex-col gap-6">
          {!setupDone && <SetupProgress />}
          <RecentAutomations />
        </div>

        <div className="flex flex-col gap-6">
          <ConnectedAccountsCard />

          <Link
            href="/contact-us"
            className="group flex items-start gap-4 rounded-[16px] bg-rail p-5 text-white transition-colors hover:bg-rail-raised"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-accent text-ink">
              <LifeBuoy className="h-5 w-5" aria-hidden />
            </span>
            <span className="min-w-0">
              <span className="flex items-center gap-1.5 font-semibold">
                Need a hand?
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </span>
              <span className="mt-1 block text-sm leading-6 text-rail-text">
                Questions about setting up an automation? Send us a message and we&apos;ll help.
              </span>
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
