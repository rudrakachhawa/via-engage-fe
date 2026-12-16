"use client";

import { useParams } from "next/navigation";
import { Loader2 } from "lucide-react";


import {
  AutomationBuilderProvider,
  AutomationBuilderState,
} from "@/context/automation-builder-context";

import { EditorValidationProvider } from "@/context/editor-validation-context";
import { AutomationEditorNavbar } from "@/components/automation/automation-editor-navbar";

import { MessagePreviewCard } from "@/components/automation/editor/message-preview-card";
import { ResponseConfigCard } from "@/components/automation/editor/response-config-card";
import { SelectAccountCard } from "@/components/automation/editor/select-account-card";
import { TriggerConfigCard } from "@/components/automation/editor/trigger-config-card";
import { useAutomationById } from "@/hooks/automation.hooks";

function AutomationEditorContent() {
  return (
    <div className="min-h-screen">
      <AutomationEditorNavbar />

      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-6 px-4 py-6 md:px-8 md:py-8 xl:grid-cols-[minmax(0,1fr)_400px] xl:gap-8">
        <div className="flex min-w-0 flex-col gap-6">
          <SelectAccountCard />

          <TriggerConfigCard />

          <ResponseConfigCard />
        </div>

        <aside className="xl:sticky xl:top-28 xl:max-h-[calc(100vh-8rem)] xl:self-start xl:overflow-y-auto">
          <MessagePreviewCard />
        </aside>
      </div>
    </div>
  );
}

export default function AutomationEditorPage() {
  const params = useParams();

  const automationId = params.id as string;

  const { data, status } = useAutomationById(automationId);

  if (status === "pending") {
    return (
      <div className="flex min-h-[70vh] items-center justify-center gap-3 text-sm text-muted-foreground" role="status">
        <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
        Loading automation…
      </div>
    );
  }

  const initialState: Partial<AutomationBuilderState> = data
    ? {
      id: data.id,

      userId: data.userId,

      igUserId: data.igUserId,

      name: data.name,

      description: data.description,

      messageTemplate: data.messageTemplate,

      triggerType: data.triggerType,

      keywords: data.keywords || [],

      targetContentId: data.targetContentId,

      targetContentType: data.targetContentType,

      targetContentUrl: data.targetContentUrl,

      targetThumbnailUrl: data.targetThumbnailUrl,

      isActive: data.isActive,

      createdAt: data.createdAt,

      updatedAt: data.updatedAt,

      instaAccount: data.instaAccount || null,
      commentReplies: data.commentReplies || [
        "Done! Check your inbox 📬",
        "Just sent it 😊 Check your messages!",
        "Your link is on the way 🚀 Check your DMs",
        "Sent successfully ✨ Go check your inbox!",
        "All set 🙌 Check your messages 📩",
      ],
      conversationStarter: data.conversationStarter || {
        message: `Hey there! 👋

So glad you're here — thanks so much for your interest 😊

Just click below, and I’ll send you the link in a moment!
`,
        buttonText: "Sure, send it!",
      },
      convertToFollower: data.convertToFollower || false,
      convertToFollowerMessage: data.convertToFollowerMessage || {
        message: `Oh no! Looks like you're not following me yet 👀

It would mean a lot if you could visit my profile and hit that follow button 😁

Once you're done, click the "I'm Following" button below and I'll send it right away ✨
`,
        buttons: [
          {
            text: "Visit Profile",
          },
          {
            text: "I'm Following",
          },
        ],
      },
      responseFlow: data.responseFlow || []
    }
    : {};

  return (
    <AutomationBuilderProvider initialState={initialState}>
      <EditorValidationProvider>
        <AutomationEditorContent />
      </EditorValidationProvider>
    </AutomationBuilderProvider>
  );
}
