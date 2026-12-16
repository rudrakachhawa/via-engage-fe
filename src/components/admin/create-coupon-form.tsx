"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";

import { createCouponApi } from "@/api/admin.api";
import { Button } from "@/components/ui/button";
import { Input, Label, fieldClassName } from "@/components/ui/input";
import { getErrorMessage } from "@/lib/api-error";
import type { Coupon } from "@/types/billing";

const EMPTY = { code: "", plan: "PRO" as Coupon["plan"], durationMonths: "1", maxRedemptions: "100", expiresAt: "", note: "" };

export function CreateCouponForm({ onCreated }: { onCreated?: (coupon: Coupon) => void }) {
    const [form, setForm] = useState(EMPTY);
    const queryClient = useQueryClient();
    const create = useMutation({
        mutationFn: createCouponApi,
        onSuccess: (coupon) => {
            setForm(EMPTY);
            queryClient.invalidateQueries({ queryKey: ["admin"] });
            onCreated?.(coupon);
        },
    });
    const set = (key: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
        setForm((f) => ({ ...f, [key]: key === "code" ? e.target.value.toUpperCase() : e.target.value }));

    return (
        <form
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            onSubmit={(e) => {
                e.preventDefault();
                create.mutate({
                    code: form.code.trim() || undefined,
                    plan: form.plan,
                    durationMonths: Number(form.durationMonths),
                    maxRedemptions: Number(form.maxRedemptions),
                    // End of the chosen day in India.
                    expiresAt: form.expiresAt ? new Date(`${form.expiresAt}T23:59:59+05:30`).toISOString() : null,
                    note: form.note.trim() || undefined,
                });
            }}
        >
            <div>
                <Label htmlFor="cc-code">Code</Label>
                <Input id="cc-code" value={form.code} onChange={set("code")} placeholder="Leave empty to generate" className="font-mono" maxLength={32} />
            </div>
            <div>
                <Label htmlFor="cc-plan">Plan it gives</Label>
                <select id="cc-plan" value={form.plan} onChange={set("plan")} className={`${fieldClassName} h-10`}>
                    <option value="PRO">Pro</option>
                    <option value="GROWTH">Growth</option>
                </select>
            </div>
            <div>
                <Label htmlFor="cc-months">Free for (months)</Label>
                <Input id="cc-months" type="number" min={1} max={36} required value={form.durationMonths} onChange={set("durationMonths")} />
            </div>
            <div>
                <Label htmlFor="cc-max">Can be used (times)</Label>
                <Input id="cc-max" type="number" min={1} required value={form.maxRedemptions} onChange={set("maxRedemptions")} />
            </div>
            <div>
                <Label htmlFor="cc-expires">Last day to redeem (optional)</Label>
                <Input id="cc-expires" type="date" value={form.expiresAt} onChange={set("expiresAt")} />
            </div>
            <div>
                <Label htmlFor="cc-note">Note (only admins see it)</Label>
                <Input id="cc-note" value={form.note} onChange={set("note")} placeholder="e.g. Diwali campaign" maxLength={500} />
            </div>
            <div className="flex items-center gap-3 sm:col-span-2 lg:col-span-3">
                <Button type="submit" disabled={create.isPending}>
                    {create.isPending && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
                    Create coupon
                </Button>
                <p role="status" className="text-sm">
                    {create.isError && <span className="text-danger">{getErrorMessage(create.error)}</span>}
                    {create.isSuccess && (
                        <span className="text-success">
                            Created <span className="font-mono font-semibold">{create.data.code}</span>.
                        </span>
                    )}
                </p>
            </div>
        </form>
    );
}
