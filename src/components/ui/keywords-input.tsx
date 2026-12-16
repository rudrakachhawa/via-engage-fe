"use client";

import {
    KeyboardEvent,
    useId,
    useState,
} from "react";

import { X } from "lucide-react";
import { useAutomationBuilder } from "@/hooks/use-automation-builder";

interface KeywordsInputProps {
    id?: string;
    placeholder?: string;
    describedBy?: string;
}

export function KeywordsInput({
    id,
    placeholder = "Type a word and press Enter",
    describedBy,
}: KeywordsInputProps = {}) {
    const fallbackId = useId();
    const inputId = id ?? fallbackId;
    const { state, updateBuilder } = useAutomationBuilder()
    const value = state.keywords
    const onChange = (arr: string[]) => {
        updateBuilder({
            keywords: arr
        })
    }
    const [input, setInput] =
        useState("");

    const addKeyword = (
        keyword: string
    ) => {
        const trimmed =
            keyword.trim();

        if (!trimmed) return;

        if (
            value.includes(trimmed)
        )
            return;

        onChange([
            ...value,
            trimmed,
        ]);
    };

    const removeKeyword = (
        keyword: string
    ) => {
        onChange(
            value.filter(
                (item) =>
                    item !== keyword
            )
        );
    };

    const handleKeyDown = (
        e: KeyboardEvent<HTMLInputElement>
    ) => {
        if (
            e.key === "," ||
            e.key === "Enter"
        ) {
            e.preventDefault();

            addKeyword(input);

            setInput("");
        }

        if (
            e.key === "Backspace" &&
            !input &&
            value.length > 0
        ) {
            removeKeyword(
                value[
                value.length - 1
                ]
            );
        }
    };

    return (
        <div
            className="
        flex min-h-11
        flex-wrap items-center
        gap-1.5
        rounded-[10px]
        border border-input
        bg-card
        px-2 py-1.5
        transition-[border-color,box-shadow] duration-150
        hover:border-border-strong
        focus-within:border-ink
        focus-within:shadow-[0_0_0_3px_var(--amber-soft)]
      "
        >
            {value.map((keyword) => (
                <span
                    key={keyword}
                    className="
            inline-flex items-center gap-1
            rounded-md
            bg-accent
            py-1 pl-2 pr-1
            font-mono text-[13px] font-medium
            text-ink
          "
                >
                    {keyword}

                    <button
                        type="button"
                        onClick={() =>
                            removeKeyword(
                                keyword
                            )
                        }
                        aria-label={`Remove keyword ${keyword}`}
                        className="
              flex h-5 w-5 items-center justify-center
              rounded
              transition-colors
              hover:bg-ink/10
            "
                    >
                        <X className="h-3 w-3" />
                    </button>
                </span>
            ))}

            <input
                id={inputId}
                value={input}
                onChange={(e) =>
                    setInput(
                        e.target.value
                    )
                }
                onKeyDown={handleKeyDown}
                onBlur={() => {
                    if (input.trim()) {
                        addKeyword(input);
                        setInput("");
                    }
                }}
                aria-describedby={describedBy}
                placeholder={value.length ? "Add another…" : placeholder}
                className="
          h-7 min-w-[140px] flex-1
          border-none
          bg-transparent
          px-1.5
          text-sm
          outline-none
          placeholder:text-muted-foreground/80
        "
            />
        </div>
    );
}
