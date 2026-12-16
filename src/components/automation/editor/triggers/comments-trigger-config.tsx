import { CommentRepliesEditor } from "./comment-replies-editor";
import { MediaKeywordTriggerConfig } from "./media-keyword-trigger-config";

export function CommentsTriggerConfig() {
    return (
        <>
            <MediaKeywordTriggerConfig
                type="FEED"
                title="Post or reel"
                placeholder="Type and press enter..."
                helperText="Add at least one. A comment containing any of these words starts the automation."
            />
            <div className="border-t border-border pt-6">
                <CommentRepliesEditor />
            </div>
        </>
    );
}
