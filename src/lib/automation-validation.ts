import type { AutomationBuilderState } from "@/context/automation-builder-context";

export type ValidationIssue = {
    /** Editor step the field lives in: 1 account, 2 trigger, 3 response. */
    step: 1 | 2 | 3;
    message: string;
    /** Set when the issue belongs to a field outside the step cards, like the name in the header. */
    field?: "name";
};

const isBlank = (value: unknown) =>
    typeof value !== "string" || value.trim() === "";

const isHttpUrl = (value: string | undefined) => {
    if (!value) return false;
    try {
        const url = new URL(value.trim());
        return url.protocol === "http:" || url.protocol === "https:";
    } catch {
        return false;
    }
};

/**
 * What an automation needs before it can go live, per trigger type.
 * Mirrors the backend's activation checks and adds the main message and button links,
 * which the backend does not check but without which nothing useful is sent.
 */
export function validateAutomation(state: AutomationBuilderState): ValidationIssue[] {
    const issues: ValidationIssue[] = [];

    if (isBlank(state.name)) {
        issues.push({ step: 1, field: "name", message: "Give the automation a name." });
    }

    if (!state.igUserId) {
        issues.push({ step: 1, message: "Choose the Instagram account it runs on." });
    }

    if (!state.triggerType) {
        issues.push({ step: 2, message: "Choose a trigger: comment, DM or story reply." });
        return issues;
    }

    if (state.triggerType === "COMMENT" && !state.targetContentId) {
        issues.push({ step: 2, message: "Choose the post or reel to watch." });
    }

    if (state.triggerType === "STORY_REPLY" && !state.targetContentId) {
        issues.push({ step: 2, message: "Choose the story to watch." });
    }

    if (!state.keywords || state.keywords.length === 0) {
        issues.push({ step: 2, message: "Add at least one keyword to watch for." });
    }

    if (state.triggerType === "COMMENT") {
        const replies = (state.commentReplies || []).filter((reply) => !isBlank(reply));
        if (replies.length === 0) {
            issues.push({ step: 2, message: "Add at least one public reply to the comment." });
        }
        if ((state.commentReplies || []).some((reply) => isBlank(reply)) && replies.length > 0) {
            issues.push({ step: 2, message: "Fill in or remove the empty public reply." });
        }

        if (isBlank(state.conversationStarter?.message)) {
            issues.push({ step: 3, message: "Write the welcome message." });
        }
        if (isBlank(state.conversationStarter?.buttonText)) {
            issues.push({ step: 3, message: "Add the welcome message's button text." });
        }

        if (state.convertToFollower) {
            if (isBlank(state.convertToFollowerMessage?.message)) {
                issues.push({ step: 3, message: "Write the follow message, or turn off “Ask them to follow first”." });
            }
            if (!state.convertToFollowerMessage?.buttons?.length) {
                issues.push({ step: 3, message: "The follow message needs its buttons." });
            }
        }
    }

    const main = state.responseFlow?.[0];
    if (!main || isBlank(main.attachment?.payload?.text)) {
        issues.push({ step: 3, message: "Write the main message people receive." });
    }

    (main?.attachment?.payload?.buttons || []).forEach((button, index) => {
        if (isBlank(button.title)) {
            issues.push({ step: 3, message: `Add a label to button ${index + 1}.` });
        }
        if (button.type === "web_url" && !isHttpUrl(button.url)) {
            issues.push({ step: 3, message: `Add a full link starting with https:// to button ${index + 1}.` });
        }
    });

    return issues;
}
