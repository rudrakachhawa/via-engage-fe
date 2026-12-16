"use client";

import { useState } from "react";

import { KeywordsInput } from "@/components/ui/keywords-input";
import { Label } from "@/components/ui/input";

import { MediaPickerModal } from "@/components/media/media-picker-modal";
import { MediaPickerTrigger } from "@/components/media/media-picker-trigger";

interface Props {
    type: "FEED" | "STORY";

    title: string;

    placeholder: string;

    helperText?: string;
}

export function MediaKeywordTriggerConfig({
    type,
    title,
    helperText,
}: Props) {
    const [open, setOpen] =
        useState(false);

    const keywordsId = `${type.toLowerCase()}-keywords`;

    return (
        <>
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <div>
                    <p className="mb-1.5 text-sm font-medium">{title}</p>

                    <MediaPickerTrigger
                        type={type}
                        onClick={() =>
                            setOpen(true)
                        }
                        label={title}
                    />
                </div>

                <div>
                    <Label htmlFor={keywordsId}>Words to watch for</Label>

                    <KeywordsInput id={keywordsId} describedBy={`${keywordsId}-help`} />

                    {helperText && (
                        <p id={`${keywordsId}-help`} className="mt-2 text-xs leading-5 text-muted-foreground">
                            {helperText}
                        </p>
                    )}
                </div>
            </div>

            <MediaPickerModal
                open={open}
                onClose={() =>
                    setOpen(false)
                }
                type={type}
            />
        </>
    );
}
