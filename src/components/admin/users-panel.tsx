"use client";

import { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2, Search } from "lucide-react";

import { setUserPlanApi } from "@/api/admin.api";
import { Button } from "@/components/ui/button";
import { Input, fieldClassName } from "@/components/ui/input";
import { useAdminUsers } from "@/hooks/admin.hooks";
import { getErrorMessage } from "@/lib/api-error";
import { PLAN_LABEL, formatDate } from "@/lib/plans";
import type { AdminUser, PlanTier } from "@/types/billing";

/** Find users and set their plan by hand (support, deals, testing). */
export function UsersPanel() {
    const [input, setInput] = useState("");
    const [q, setQ] = useState("");
    useEffect(() => {
        const t = setTimeout(() => setQ(input.trim()), 300);
        return () => clearTimeout(t);
    }, [input]);
    const { data: users, status } = useAdminUsers(q);

    return (
        <div className="flex flex-col gap-3">
            <div className="relative max-w-sm">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
                <Input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Search by email or name" className="pl-9" aria-label="Search users" />
            </div>
            <div className="overflow-x-auto rounded-[12px] border border-border bg-card">
                <table className="w-full min-w-[820px] text-sm">
                    <thead className="bg-paper text-left text-xs text-muted-foreground">
                        <tr>
                            <th scope="col" className="px-4 py-2.5 font-medium">User</th>
                            <th scope="col" className="px-4 py-2.5 font-medium">Plan</th>
                            <th scope="col" className="px-4 py-2.5 text-right font-medium">Runs this month</th>
                            <th scope="col" className="px-4 py-2.5 text-right font-medium">IG accounts</th>
                            <th scope="col" className="px-4 py-2.5 font-medium">Change plan</th>
                        </tr>
                    </thead>
                    <tbody>
                        {status === "pending" && (
                            <tr><td colSpan={5} className="px-4 py-6 text-center text-muted-foreground">Loading…</td></tr>
                        )}
                        {users?.length === 0 && (
                            <tr><td colSpan={5} className="px-4 py-6 text-center text-muted-foreground">No users found.</td></tr>
                        )}
                        {users?.map((user) => <UserRow key={user.id} user={user} />)}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function UserRow({ user }: { user: AdminUser }) {
    const [plan, setPlan] = useState<PlanTier>(user.plan);
    const [months, setMonths] = useState("");
    const queryClient = useQueryClient();
    const save = useMutation({
        mutationFn: () => setUserPlanApi(user.id, plan, plan === "FREE" || !months ? null : Number(months)),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin"] }),
    });

    return (
        <tr className="border-t border-border align-top">
            <td className="px-4 py-3">
                <span className="block font-semibold">{user.name || "—"}</span>
                <span className="block text-xs text-muted-foreground">{user.email}</span>
                {user.role === "ADMIN" && <span className="text-xs font-semibold text-accent-ink">Admin</span>}
            </td>
            <td className="px-4 py-3">
                <span className="font-semibold">{PLAN_LABEL[user.plan]}</span>
                {user.plan !== "FREE" && (
                    <span className="block text-xs text-muted-foreground">
                        {user.planSource === "COUPON" ? "Coupon" : "Manual"}, {user.planEndsAt ? `until ${formatDate(user.planEndsAt)}` : "no end"}
                    </span>
                )}
            </td>
            <td className="tabular px-4 py-3 text-right">
                {user.runsThisMonth.toLocaleString("en-IN")}
                {user.blockedRunsThisMonth > 0 && (
                    <span className="block text-xs text-danger">{user.blockedRunsThisMonth} missed</span>
                )}
            </td>
            <td className="tabular px-4 py-3 text-right">{user._count.instaAccounts}</td>
            <td className="px-4 py-3">
                <form
                    className="flex items-center gap-2"
                    onSubmit={(e) => {
                        e.preventDefault();
                        save.mutate();
                    }}
                >
                    <select
                        value={plan}
                        onChange={(e) => setPlan(e.target.value as PlanTier)}
                        className={`${fieldClassName} h-9 w-28`}
                        aria-label={`Plan for ${user.email}`}
                    >
                        <option value="FREE">Free</option>
                        <option value="PRO">Pro</option>
                        <option value="GROWTH">Growth</option>
                    </select>
                    {plan !== "FREE" && (
                        <Input
                            type="number"
                            min={1}
                            max={120}
                            value={months}
                            onChange={(e) => setMonths(e.target.value)}
                            placeholder="Months"
                            title="Empty = no end date"
                            className="h-9 w-24"
                            aria-label="Months (empty for no end date)"
                        />
                    )}
                    <Button type="submit" size="sm" variant="secondary" disabled={save.isPending}>
                        {save.isPending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : "Set"}
                    </Button>
                </form>
                {save.isError && <p className="mt-1 text-xs text-danger">{getErrorMessage(save.error)}</p>}
            </td>
        </tr>
    );
}
