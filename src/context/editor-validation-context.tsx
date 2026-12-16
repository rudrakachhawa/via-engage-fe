"use client";

import { createContext, useContext, useMemo, useState } from "react";

import { useAutomationBuilder } from "@/hooks/use-automation-builder";
import { validateAutomation, type ValidationIssue } from "@/lib/automation-validation";

interface EditorValidationValue {
    issues: ValidationIssue[];
    /** True once the person tried to go live (or save a live automation) with gaps. */
    showIssues: boolean;
    setShowIssues: (show: boolean) => void;
}

const EditorValidationContext = createContext<EditorValidationValue | null>(null);

export function EditorValidationProvider({ children }: { children: React.ReactNode }) {
    const { state } = useAutomationBuilder();
    const [showIssues, setShowIssues] = useState(false);
    const issues = useMemo(() => validateAutomation(state), [state]);
    const value = useMemo(() => ({ issues, showIssues, setShowIssues }), [issues, showIssues]);

    return (
        <EditorValidationContext.Provider value={value}>
            {children}
        </EditorValidationContext.Provider>
    );
}

export function useEditorValidation() {
    const context = useContext(EditorValidationContext);
    if (!context) {
        throw new Error("useEditorValidation must be used inside EditorValidationProvider");
    }
    return context;
}

/** Issues for one editor step, only once they should be shown. */
export function useStepIssues(step: ValidationIssue["step"]) {
    const { issues, showIssues } = useEditorValidation();
    return showIssues ? issues.filter((issue) => issue.step === step && !issue.field).map((issue) => issue.message) : [];
}
