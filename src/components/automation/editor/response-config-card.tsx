"use client";

import { Image as ImageIcon, LayoutTemplate, Link2, MessageSquareText, Plus, X } from "lucide-react";
import type React from "react";

import { Input, Label, Textarea } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import type { AutomationBuilderState } from "@/context/automation-builder-context";
import { useAutomationBuilder } from "@/hooks/use-automation-builder";

import { useStepIssues } from "@/context/editor-validation-context";

import { EditorCard } from "./editor-card";
import { ProBadge } from "@/components/billing/pro-badge";
import { useMyBilling } from "@/hooks/billing.hooks";

type ResponseMessage = AutomationBuilderState["responseFlow"][number];
type ResponseButton = NonNullable<ResponseMessage["attachment"]>["payload"]["buttons"][number];

const MAX_BUTTONS = 3;

function emptyTextMessage(): ResponseMessage {
    return {
        type: "TEXT",
        attachment: {
            type: "template",
            payload: {
                template_type: "button",
                text: "",
                buttons: [],
            },
        },
    };
}

/** Returns a copy of message with its payload changed, keeping the shape the API expects. */
function withPayload(
    message: ResponseMessage,
    change: (payload: NonNullable<ResponseMessage["attachment"]>["payload"]) => Partial<NonNullable<ResponseMessage["attachment"]>["payload"]>
): ResponseMessage {
    const payload = message.attachment?.payload ?? {
        template_type: "",
        text: "",
        buttons: [],
    };
    const buttons = (payload.buttons ?? [])
        .filter((btn) => btn.type === "web_url" || btn.type === "postback")
        .map((btn) => ({ ...btn }));

    return {
        ...message,
        attachment: {
            type: message.attachment?.type ?? "",
            payload: {
                ...payload,
                template_type: payload.template_type ?? "",
                buttons,
                ...change({ ...payload, buttons }),
            },
        },
    };
}

export function ResponseConfigCard() {
    const {
        state,
        updateBuilder,
    } = useAutomationBuilder();

    const issues = useStepIssues(3);

    // The follow-gate is a Pro/Growth feature. If it was turned on before a
    // downgrade, the switch stays so it can be turned off.
    const { data: billing } = useMyBilling();
    const followGateLocked = billing ? !billing.limits.convertToFollower : false;

    const flow = state.responseFlow || [];

    const updateMessage = (index: number, next: ResponseMessage) => {
        const updated = [...flow];
        updated[index] = next;
        updateBuilder({ responseFlow: updated });
    };

    return (
        <EditorCard
            step={3}
            issues={issues}
            title="Then send this"
            description="What people receive after they trigger the automation."
        >
            <div className="flex flex-col gap-5">
                {/* Conversation Starter */}
                {state.triggerType === "COMMENT" && (
                    <SubSection
                        title="Welcome message"
                        description="The first DM they get, with one button. Tapping it sends your main message."
                    >
                        <div className="flex flex-col gap-4">
                            <div>
                                <Label htmlFor="starter-message">Message</Label>
                                <Textarea
                                    id="starter-message"
                                    value={state.conversationStarter?.message || ""}
                                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                                        updateBuilder({
                                            conversationStarter: {
                                                ...state.conversationStarter,
                                                message: e.target.value,
                                                buttonText: state.conversationStarter?.buttonText ?? "",
                                            },
                                        })
                                    }
                                    placeholder="Hey! Tap below and I'll send it over 👇"
                                    className="min-h-[132px]"
                                />
                            </div>

                            <div>
                                <Label htmlFor="starter-button">Button text</Label>
                                <Input
                                    id="starter-button"
                                    value={state.conversationStarter?.buttonText || ""}
                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                                        updateBuilder({
                                            conversationStarter: {
                                                message: state.conversationStarter?.message ?? "",
                                                buttonText: e.target.value,
                                            },
                                        })
                                    }
                                    placeholder="Send it!"
                                />
                            </div>
                        </div>
                    </SubSection>
                )}

                {/* Convert To Follower */}
                {state.triggerType === "COMMENT" && (
                    <SubSection
                        title="Ask them to follow first"
                        description={
                            followGateLocked
                                ? "Available on Pro and Growth. People who don't follow you get this message before your main DM."
                                : "People who don't follow you get this message before your main DM."
                        }
                        action={
                            followGateLocked && !state.convertToFollower ? (
                                <ProBadge />
                            ) : (
                            <Switch
                                checked={state.convertToFollower}
                                onCheckedChange={() =>
                                    updateBuilder({
                                        convertToFollower:
                                            !state.convertToFollower,
                                    })
                                }
                                aria-label="Ask them to follow first"
                            />
                            )
                        }
                    >
                        {state.convertToFollower && (
                            <div>
                                <Label htmlFor="follow-message">Follow message</Label>
                                <Textarea
                                    id="follow-message"
                                    value={state.convertToFollowerMessage?.message || ""}
                                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                                        updateBuilder({
                                            convertToFollowerMessage: {
                                                ...state.convertToFollowerMessage,
                                                message: e.target.value,
                                                buttons:
                                                    state.convertToFollowerMessage?.buttons || []
                                            },
                                        })
                                    }
                                    className="min-h-[160px]"
                                />

                                {(state.convertToFollowerMessage?.buttons?.length ?? 0) > 0 && (
                                    <div className="mt-3 flex flex-wrap items-center gap-2">
                                        <span className="text-xs text-muted-foreground">Buttons:</span>
                                        {state.convertToFollowerMessage?.buttons?.map((button, index) => (
                                            <span
                                                key={index}
                                                className="rounded-full border border-border bg-paper px-3 py-1 text-xs font-medium"
                                            >
                                                {button.text}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </SubSection>
                )}

                {/* Response Flow */}
                {flow.length === 0 && (
                    <div className="rounded-[12px] border border-dashed border-border-strong p-4">
                        <p className="text-sm font-semibold">Add your main message</p>
                        <p className="mt-0.5 text-xs text-muted-foreground">Choose what kind of DM to send.</p>

                        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
                            <MessageTypeButton
                                icon={MessageSquareText}
                                title="Text message"
                                hint="Text with up to three link buttons"
                                onClick={() => updateBuilder({ responseFlow: [emptyTextMessage()] })}
                            />
                            <MessageTypeButton icon={ImageIcon} title="Image message" hint="Coming soon" disabled />
                            <MessageTypeButton icon={LayoutTemplate} title="Card message" hint="Coming soon" disabled />
                        </div>
                    </div>
                )}

                {flow.map((message, index) => {
                    const payload = message.attachment?.payload;
                    const buttons: ResponseButton[] = payload?.buttons || [];

                    return (
                        <SubSection
                            key={index}
                            title="Main message"
                            description={`Text with optional link buttons. Use {first_name} or {username} to personalise it.`}
                        >
                            <div className="flex flex-col gap-5">
                                <div>
                                    <Label htmlFor={`response-text-${index}`}>Message</Label>
                                    <Textarea
                                        id={`response-text-${index}`}
                                        value={payload?.text || ""}
                                        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                                            updateMessage(index, withPayload(message, () => ({ text: e.target.value })))
                                        }
                                        placeholder="Hey {first_name}! Here's the link you asked for 👇"
                                        className="min-h-[160px]"
                                    />
                                </div>

                                <div>
                                    <div className="flex items-center justify-between gap-4">
                                        <p className="text-sm font-medium">
                                            Buttons{" "}
                                            <span className="tabular font-normal text-muted-foreground">
                                                {buttons.length} of {MAX_BUTTONS}
                                            </span>
                                        </p>
                                    </div>

                                    {buttons.length > 0 && (
                                        <ul className="mt-2 flex flex-col gap-2">
                                            {buttons.map((button, buttonIndex) => (
                                                <li
                                                    key={buttonIndex}
                                                    className="grid grid-cols-[1fr_auto] gap-2 rounded-[12px] border border-border bg-paper p-2 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_auto]"
                                                >
                                                    <Input
                                                        value={button.title}
                                                        aria-label={`Button ${buttonIndex + 1} label`}
                                                        placeholder="Button label"
                                                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                                                            updateMessage(index, withPayload(message, (p) => ({
                                                                buttons: p.buttons.map((b, i) =>
                                                                    i === buttonIndex ? { ...b, title: e.target.value } : b
                                                                ),
                                                            })))
                                                        }
                                                    />
                                                    <div className="relative col-span-2 row-start-2 md:col-span-1 md:row-start-auto">
                                                        <Link2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
                                                        <Input
                                                            value={button.url || ""}
                                                            type="url"
                                                            inputMode="url"
                                                            aria-label={`Button ${buttonIndex + 1} link`}
                                                            placeholder="https://"
                                                            className="pl-9"
                                                            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                                                                updateMessage(index, withPayload(message, (p) => ({
                                                                    buttons: p.buttons.map((b, i) =>
                                                                        i === buttonIndex ? { ...b, url: e.target.value } : b
                                                                    ),
                                                                })))
                                                            }
                                                        />
                                                    </div>
                                                    <button
                                                        type="button"
                                                        aria-label={`Remove button ${buttonIndex + 1}`}
                                                        onClick={() =>
                                                            updateMessage(index, withPayload(message, (p) => ({
                                                                buttons: p.buttons.filter((_, i) => i !== buttonIndex),
                                                            })))
                                                        }
                                                        className="flex h-10 w-10 items-center justify-center rounded-[10px] text-muted-foreground transition-colors hover:bg-danger-soft hover:text-danger"
                                                    >
                                                        <X className="h-4 w-4" />
                                                    </button>
                                                </li>
                                            ))}
                                        </ul>
                                    )}

                                    <button
                                        type="button"
                                        disabled={buttons.length >= MAX_BUTTONS}
                                        onClick={() =>
                                            updateMessage(index, withPayload(message, (p) => ({
                                                buttons: [...p.buttons, { type: "web_url", title: "", url: "" }],
                                            })))
                                        }
                                        className="mt-2 inline-flex h-9 items-center gap-1.5 rounded-[10px] px-2.5 text-sm font-semibold text-ink-soft transition-colors hover:bg-paper hover:text-ink disabled:pointer-events-none disabled:opacity-40"
                                    >
                                        <Plus className="h-4 w-4" aria-hidden />
                                        Add a button
                                    </button>
                                </div>
                            </div>
                        </SubSection>
                    );
                })}
            </div>
        </EditorCard>
    );
}

function SubSection({
    title,
    description,
    action,
    children,
}: {
    title: string;
    description?: string;
    action?: React.ReactNode;
    children?: React.ReactNode;
}) {
    return (
        <div className="border-t border-border pt-5 first:border-t-0 first:pt-0">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <h3 className="text-[15px] font-semibold">{title}</h3>
                    {description && (
                        <p className="mt-0.5 max-w-[60ch] text-sm leading-6 text-muted-foreground">{description}</p>
                    )}
                </div>
                {action}
            </div>
            {children && <div className="mt-4">{children}</div>}
        </div>
    );
}

function MessageTypeButton({
    icon: Icon,
    title,
    hint,
    onClick,
    disabled,
}: {
    icon: typeof MessageSquareText;
    title: string;
    hint: string;
    onClick?: () => void;
    disabled?: boolean;
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            disabled={disabled}
            className="flex flex-col items-start gap-2 rounded-[12px] border border-border bg-card p-3 text-left transition-[border-color,background-color] duration-150 hover:border-border-strong hover:bg-paper disabled:pointer-events-none disabled:opacity-50"
        >
            <Icon className="h-[18px] w-[18px] text-ink-soft" aria-hidden />
            <span>
                <span className="block text-sm font-semibold">{title}</span>
                <span className="block text-xs text-muted-foreground">{hint}</span>
            </span>
        </button>
    );
}
