"use client";

import Link from "next/link";

import { AdminGuard } from "@/components/admin/admin-guard";
import { CouponStatusBadge } from "@/components/admin/coupon-status-badge";
import { CreateCouponForm } from "@/components/admin/create-coupon-form";
import { StatTile } from "@/components/admin/stat-tile";
import { UsersPanel } from "@/components/admin/users-panel";
import { PageHeader } from "@/components/layout/page-header";
import { useAdminOverview, useCoupons } from "@/hooks/admin.hooks";
import { PLAN_LABEL, formatDate } from "@/lib/plans";

export default function AdminPage() {
    return (
        <div className="flex flex-col gap-8">
            <PageHeader title="Admin" description="Coupon codes, plans and usage across ezzzDM." />
            <AdminGuard>
                <Overview />
                <section className="flex flex-col gap-3">
                    <h2 className="text-lg font-semibold">New coupon</h2>
                    <div className="rounded-[16px] border border-border bg-card p-5 shadow-[var(--shadow-sm)] md:p-6">
                        <CreateCouponForm />
                    </div>
                </section>
                <CouponsTable />
                <section className="flex flex-col gap-3">
                    <h2 className="text-lg font-semibold">Users</h2>
                    <UsersPanel />
                </section>
            </AdminGuard>
        </div>
    );
}

function Overview() {
    const { data } = useAdminOverview();
    if (!data) return <div className="h-20 animate-pulse rounded-[14px] bg-paper-sunken" aria-busy="true" aria-label="Loading overview" />;
    return (
        <section className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
            <StatTile label="Users" value={data.users} />
            <StatTile label="On Free" value={data.plans.FREE} />
            <StatTile label="On Pro" value={data.plans.PRO} />
            <StatTile label="On Growth" value={data.plans.GROWTH} />
            <StatTile label="Coupons redeemed" value={data.redemptions} note={`${data.coupons} codes`} />
            <StatTile
                label="Runs this month"
                value={data.runsThisMonth}
                note={data.blockedRunsThisMonth ? `${data.blockedRunsThisMonth.toLocaleString("en-IN")} blocked by limits` : undefined}
            />
        </section>
    );
}

function CouponsTable() {
    const { data: coupons, status } = useCoupons();
    return (
        <section className="flex flex-col gap-3">
            <h2 className="text-lg font-semibold">Coupons</h2>
            <div className="overflow-x-auto rounded-[12px] border border-border bg-card">
                <table className="w-full min-w-[760px] text-sm">
                    <thead className="bg-paper text-left text-xs text-muted-foreground">
                        <tr>
                            <th scope="col" className="px-4 py-2.5 font-medium">Code</th>
                            <th scope="col" className="px-4 py-2.5 font-medium">Gives</th>
                            <th scope="col" className="px-4 py-2.5 text-right font-medium">Used</th>
                            <th scope="col" className="px-4 py-2.5 font-medium">Redeem until</th>
                            <th scope="col" className="px-4 py-2.5 font-medium">Status</th>
                            <th scope="col" className="px-4 py-2.5 font-medium">Created</th>
                        </tr>
                    </thead>
                    <tbody>
                        {status === "pending" && (
                            <tr><td colSpan={6} className="px-4 py-6 text-center text-muted-foreground">Loading…</td></tr>
                        )}
                        {coupons?.length === 0 && (
                            <tr><td colSpan={6} className="px-4 py-6 text-center text-muted-foreground">No coupons yet. Create one above.</td></tr>
                        )}
                        {coupons?.map((c) => (
                            <tr key={c.id} className="border-t border-border hover:bg-paper">
                                <td className="px-4 py-3">
                                    <Link href={`/admin/coupons/${c.id}`} className="font-mono font-semibold hover:underline">
                                        {c.code}
                                    </Link>
                                    {c.note && <span className="block text-xs text-muted-foreground">{c.note}</span>}
                                </td>
                                <td className="px-4 py-3">
                                    {PLAN_LABEL[c.plan]} · {c.durationMonths} month{c.durationMonths === 1 ? "" : "s"}
                                </td>
                                <td className="tabular px-4 py-3 text-right">
                                    {c.redemptionCount.toLocaleString("en-IN")} / {c.maxRedemptions.toLocaleString("en-IN")}
                                </td>
                                <td className="px-4 py-3">{c.expiresAt ? formatDate(c.expiresAt) : "No deadline"}</td>
                                <td className="px-4 py-3"><CouponStatusBadge status={c.status} /></td>
                                <td className="px-4 py-3 text-muted-foreground">{formatDate(c.createdAt)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}
