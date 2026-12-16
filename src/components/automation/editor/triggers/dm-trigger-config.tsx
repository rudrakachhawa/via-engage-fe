"use client";

import { KeywordsInput } from "@/components/ui/keywords-input";
import { Label } from "@/components/ui/input";

export function DmTriggerConfig() {

    return (
        <div>
            <Label htmlFor="dm-keywords">Words to watch for</Label>

            <KeywordsInput id="dm-keywords" describedBy="dm-keywords-help" />

            <p id="dm-keywords-help" className="mt-2 text-xs leading-5 text-muted-foreground">
                Add at least one. A DM that contains any of these words starts the automation.
            </p>
        </div>
    );
}
