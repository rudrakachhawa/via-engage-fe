"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";

import { updateCouponApi, type UpdateCouponInput } from "@/api/admin.api";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { getErrorMessage } from "@/lib/api-error";
import type { Coupon } from "@/types/billing";

const toDateInput = (iso: string | null) =>
    iso ? new Date(new Date(iso).getTime() + 330 * 60 * 1000).toISOString().slice(0, 10) : "";

/** Turn a code on or off, change how many times it can be used and until when. */
export function CouponSettings({ coupon }: { coupon: Coupon }) {
    const [maxRedemptions, setMax] = useState(String(coupon.maxRedemptions));
    const [expiresAt, setExpires] = useState(toDateInput(coupon.expiresAt));
    const [note, setNote] = useState(coupon.note ?? "");
    const queryClient = useQueryClient();
    const update = useMutation({
        mutationFn: (input: UpdateCouponInput) => updateCouponApi(coupon.id, input),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin"] }),
    });

    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4">
                <div>
                    <p className="text-sm font-semibold">Code is on</p>
                    <p className="text-xs text-muted-foreground">Turned off, nobody can redeem it. People who already did keep their plan.</p>
                </div>
                <Switch
                    checked={coupon.isActive}
                    onCheckedChange={() => update.mutate({ isActive: !coupon.isActive })}
                    disabled={update.isPending}
                    aria-label={coupon.isActive ? "Turn code off" : "Turn code on"}
                />
            </div>
            <form
                className="grid gap-3 sm:grid-cols-3"
                onSubmit={(e) => {
                    e.preventDefault();
                    update.mutate({
                        maxRedemptions: Number(maxRedemptions),
                        expiresAt: expiresAt ? new Date(`${expiresAt}T23:59:59+05:30`).toISOString() : null,
                        note,
                    });
                }}
            >
                <div>
                    <Label htmlFor="cs-max">Can be used (times)</Label>
                    <Input id="cs-max" type="number" min={Math.max(coupon.redemptionCount, 1)} value={maxRedemptions} onChange={(e) => setMax(e.target.value)} />
                </div>
                <div>
                    <Label htmlFor="cs-exp">Last day to redeem</Label>
                    <Input id="cs-exp" type="date" value={expiresAt} onChange={(e) => setExpires(e.target.value)} />
                </div>
                <div>
                    <Label htmlFor="cs-note">Note</Label>
                    <Input id="cs-note" value={note} onChange={(e) => setNote(e.target.value)} maxLength={500} />
                </div>
                <div className="flex items-center gap-3 sm:col-span-3">
                    <Button type="submit" variant="secondary" disabled={update.isPending}>
                        {update.isPending && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
                        Save changes
                    </Button>
                    <p role="status" className="text-sm">
                        {update.isError && <span className="text-danger">{getErrorMessage(update.error)}</span>}
                        {update.isSuccess && <span className="text-success">Saved.</span>}
                    </p>
                </div>
            </form>
        </div>
    );
}
