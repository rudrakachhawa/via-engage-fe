"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CheckCircle2, Loader2, Ticket } from "lucide-react";

import { redeemCouponApi } from "@/api/billing.api";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { getErrorMessage } from "@/lib/api-error";
import { PLAN_LABEL, formatDate } from "@/lib/plans";

export function RedeemCouponForm() {
    const [code, setCode] = useState("");
    const queryClient = useQueryClient();
    const redeem = useMutation({
        mutationFn: redeemCouponApi,
        onSuccess: () => {
            setCode("");
            queryClient.invalidateQueries({ queryKey: ["billing"] });
        },
    });

    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                if (code.trim()) redeem.mutate(code.trim());
            }}
        >
            <Label htmlFor="coupon-code">Have a coupon code?</Label>
            <div className="flex gap-2">
                <Input
                    id="coupon-code"
                    value={code}
                    onChange={(e) => {
                        setCode(e.target.value.toUpperCase());
                        if (redeem.isError || redeem.isSuccess) redeem.reset();
                    }}
                    placeholder="ENTER-CODE"
                    autoComplete="off"
                    spellCheck={false}
                    className="font-mono tracking-wider"
                    aria-invalid={redeem.isError || undefined}
                    aria-describedby="coupon-result"
                />
                <Button type="submit" disabled={!code.trim() || redeem.isPending} className="shrink-0">
                    {redeem.isPending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Ticket className="h-4 w-4" aria-hidden />}
                    Redeem
                </Button>
            </div>
            <p id="coupon-result" role="status" className="mt-2 min-h-5 text-sm">
                {redeem.isError && <span className="text-danger">{getErrorMessage(redeem.error, "That code didn't work.")}</span>}
                {redeem.isSuccess && (
                    <span className="inline-flex items-center gap-1.5 text-success">
                        <CheckCircle2 className="h-4 w-4" aria-hidden />
                        {PLAN_LABEL[redeem.data.plan]} plan active until {formatDate(redeem.data.periodEnd)}.
                    </span>
                )}
            </p>
        </form>
    );
}
