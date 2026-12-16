"use client";

import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { Loader2, Plus } from "lucide-react";

import { Button, type ButtonProps } from "@/components/ui/button";
import { createAutomationApi } from "@/api/automations.api";
import { useAutomations } from "@/hooks/automation.hooks";

interface CreateAutomationButtonProps {
    className?: string;
    variant?: ButtonProps["variant"];
    size?: ButtonProps["size"];
    label?: string;
    ariaLabel?: string;
}

export function CreateAutomationButton({
    className,
    variant = "primary",
    size = "md",
    label = "New automation",
    ariaLabel,
}: CreateAutomationButtonProps) {
    const router = useRouter();
    const { refetch: refetchAllAutomations } = useAutomations()
    const {
        mutate: createAutomation,
        status: createStatus,
    } = useMutation({
        mutationFn: () => createAutomationApi({}),
        onSuccess: (createdAutomation) => {
            if (createdAutomation && createdAutomation.id) {
                refetchAllAutomations()
                router.push(`/automations/${createdAutomation.id}`);
            }
        },
    });

    const isLoading = createStatus === "pending";

    return (
        <Button
            onClick={() => createAutomation()}
            disabled={isLoading}
            variant={variant}
            size={size}
            className={className}
            aria-label={ariaLabel}
            title={ariaLabel}
        >
            {isLoading ? (
                <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                    {label && "Creating…"}
                </>
            ) : (
                <>
                    <Plus className="h-4 w-4" aria-hidden />
                    {label}
                </>
            )}
        </Button>
    );
}
