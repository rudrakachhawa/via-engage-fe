"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Download } from "lucide-react";

import { AdminGuard } from "@/components/admin/admin-guard";
import { CouponSettings } from "@/components/admin/coupon-settings";
import { CouponStatusBadge } from "@/components/admin/coupon-status-badge";
import { RedemptionsChart } from "@/components/admin/redemptions-chart";
import { StatTile } from "@/components/admin/stat-tile";
import { Button } from "@/components/ui/button";
import { useCouponDetail } from "@/hooks/admin.hooks";
import { PLAN_LABEL, formatDate } from "@/lib/plans";
import type { CouponDetail } from "@/types/billing";

function downloadCsv(detail: CouponDetail) {
    const header = ["Name", "Email", "Redeemed at", "Plan", "Plan until", "Still on coupon plan", "Current plan", "Instagram accounts", "Runs this month", "Signed up"];
    const rows = detail.users.map((u) => [
        u.user.name ?? "",
        u.user.email,
        u.redeemedAt,
        u.plan,
        u.periodEnd,
        u.activeFromCoupon ? "yes" : "no",
        u.user.currentPlan,
        u.user.instaAccounts.map((a) => `@${a.userName}`).join(" "),
        String(u.user.runsThisMonth),
        u.user.signedUpAt,
    ]);
    const csv = [header, ...rows].map((r) => r.map((v) => `"${v.replace(/"/g, '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `coupon-${detail.coupon.code}-users.csv`;
    a.click();
    URL.revokeObjectURL(url);
}

export default function CouponDetailPage() {
    const { id } = useParams<{ id: string }>();
    return (
        <div className="flex flex-col gap-8">
            <Link href="/admin" className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-ink">
                <ArrowLeft className="h-4 w-4" aria-hidden /> Admin
            </Link>
            <AdminGuard>
                <Detail id={id} />
            </AdminGuard>
        </div>
    );
}

function Detail({ id }: { id: string }) {
    const { data, status } = useCouponDetail(id);
    if (status === "pending") return <div className="h-40 animate-pulse rounded-[16px] bg-paper-sunken" aria-busy="true" aria-label="Loading coupon" />;
    if (!data) return <p className="text-sm text-muted-foreground">This coupon couldn&apos;t be loaded.</p>;
    const { coupon, metrics, users } = data;

    return (
        <>
            <header className="flex flex-wrap items-center gap-3">
                <h1 className="font-mono text-2xl font-bold tracking-wide">{coupon.code}</h1>
                <CouponStatusBadge status={coupon.status} />
                <p className="w-full text-sm text-muted-foreground">
                    Gives {PLAN_LABEL[coupon.plan]} free for {coupon.durationMonths} month{coupon.durationMonths === 1 ? "" : "s"} ·
                    created {formatDate(coupon.createdAt)}
                    {coupon.createdBy?.email ? ` by ${coupon.createdBy.email}` : ""}
                    {coupon.note ? ` · ${coupon.note}` : ""}
                </p>
            </header>

            <section className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
                <StatTile label="Redeemed" value={metrics.redemptions} note={`of ${coupon.maxRedemptions.toLocaleString("en-IN")}`} />
                <StatTile label="Uses left" value={metrics.remaining} />
                <StatTile label="Still on the plan" value={metrics.activeUsers} />
                <StatTile label="Plan ended" value={metrics.expiredUsers} />
                <StatTile label="Connected Instagram" value={metrics.usersWithInstagram} />
                <StatTile label="Their runs this month" value={metrics.totalRunsThisMonth} />
            </section>

            <section className="grid gap-4 lg:grid-cols-2">
                <div className="rounded-[16px] border border-border bg-card p-5 shadow-[var(--shadow-sm)] md:p-6">
                    <h2 className="mb-4 text-base font-semibold">Redemptions per day</h2>
                    <RedemptionsChart points={data.redemptionsByDay} />
                </div>
                <div className="rounded-[16px] border border-border bg-card p-5 shadow-[var(--shadow-sm)] md:p-6">
                    <h2 className="mb-4 text-base font-semibold">Settings</h2>
                    <CouponSettings key={coupon.id + coupon.maxRedemptions + coupon.expiresAt} coupon={coupon} />
                </div>
            </section>

            <section className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold">People who used it ({users.length})</h2>
                    <Button variant="secondary" size="sm" onClick={() => downloadCsv(data)} disabled={users.length === 0}>
                        <Download className="h-4 w-4" aria-hidden /> Export CSV
                    </Button>
                </div>
                <div className="overflow-x-auto rounded-[12px] border border-border bg-card">
                    <table className="w-full min-w-[860px] text-sm">
                        <thead className="bg-paper text-left text-xs text-muted-foreground">
                            <tr>
                                <th scope="col" className="px-4 py-2.5 font-medium">User</th>
                                <th scope="col" className="px-4 py-2.5 font-medium">Redeemed</th>
                                <th scope="col" className="px-4 py-2.5 font-medium">Plan until</th>
                                <th scope="col" className="px-4 py-2.5 font-medium">Plan now</th>
                                <th scope="col" className="px-4 py-2.5 font-medium">Instagram</th>
                                <th scope="col" className="px-4 py-2.5 text-right font-medium">Runs this month</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.length === 0 && (
                                <tr><td colSpan={6} className="px-4 py-6 text-center text-muted-foreground">Nobody has used this code yet.</td></tr>
                            )}
                            {users.map((u) => (
                                <tr key={u.redemptionId} className="border-t border-border">
                                    <td className="px-4 py-3">
                                        <span className="block font-semibold">{u.user.name || "—"}</span>
                                        <span className="block text-xs text-muted-foreground">{u.user.email}</span>
                                    </td>
                                    <td className="px-4 py-3">{formatDate(u.redeemedAt)}</td>
                                    <td className="px-4 py-3">
                                        {formatDate(u.periodEnd)}
                                        <span className={`block text-xs ${u.activeFromCoupon ? "text-success" : "text-muted-foreground"}`}>
                                            {u.activeFromCoupon ? "Active" : new Date(u.periodEnd) <= new Date() ? "Ended" : "Replaced by another plan"}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3">{PLAN_LABEL[u.user.currentPlan]}</td>
                                    <td className="px-4 py-3">
                                        {u.user.instaAccounts.length ? u.user.instaAccounts.map((a) => `@${a.userName}`).join(", ") : <span className="text-muted-foreground">None</span>}
                                    </td>
                                    <td className="tabular px-4 py-3 text-right">{u.user.runsThisMonth.toLocaleString("en-IN")}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </>
    );
}
