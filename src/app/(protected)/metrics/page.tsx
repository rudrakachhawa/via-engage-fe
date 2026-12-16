"use client";

import { AccountMetrics } from "@/components/dashboard/account-metrics";
import { PageHeader } from "@/components/layout/page-header";

export default function MetricsPage() {
    return (
        <div className="flex flex-col gap-8">
            <PageHeader
                title="Metrics"
                description="How often your automations ran and the followers they gained, for each Instagram account."
            />
            <AccountMetrics />
        </div>
    );
}
