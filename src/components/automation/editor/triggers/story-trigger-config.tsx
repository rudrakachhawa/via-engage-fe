import { MediaKeywordTriggerConfig } from "./media-keyword-trigger-config";

export function StoryTriggerConfig() {
    return (
        <MediaKeywordTriggerConfig
            type="STORY"
            title="Story"
            placeholder="wow, fire, link..."
            helperText="Add at least one. A story reply containing any of these words starts the automation."
        />
    );
}
