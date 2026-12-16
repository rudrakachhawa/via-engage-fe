"use client";

import type { InstaAccount } from "@/types/api";
import { deleteAutomationApi, toggleAutomationApi, updateAutomationApi } from "@/api/automations.api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import {
    createContext,
    useCallback,
    useLayoutEffect,
    useMemo,
    useReducer,
    useRef,
} from "react";


export type TriggerType = "COMMENT" | "DM" | "STORY_REPLY" | null;

export interface AutomationBuilderState {
    id: string | null;
    userId: string | null;
    igUserId: string | null;
    name: string | null;
    description: string | null;
    messageTemplate: string | null;
    triggerType: TriggerType;
    keywords: string[];
    commentReplies: string[];
    targetContentId: string | null;
    targetContentType: string | null;
    targetContentUrl: string | null;
    targetThumbnailUrl: string | null;
    isActive: boolean;
    createdAt: string | null;
    updatedAt: string | null;
    instaAccount?: InstaAccount | null;
    conversationStarter: {
        message: string;
        buttonText: string;
    } | null;
    convertToFollower: boolean;
    convertToFollowerMessage: {
        message: string;
        buttons: {
            text: string;
        }[];
    } | null;
    responseFlow: {
        type: "TEXT" | "IMAGE" | "CARD";

        attachment?: {

            type: string;

            payload: {

                template_type: string;

                text: string;

                buttons: {
                    type: "web_url" | "postback";

                    url?: string;

                    payload?: string;

                    title: string;

                }[]

            }

        }

    }[]
}

type Action = {
    type: "PATCH_STATE";
    payload: Partial<AutomationBuilderState>;
};

// Populate with the sample data provided in the prompt
const defaultState: AutomationBuilderState = {
    id: null,
    userId: null,
    igUserId: null,
    name: "Untitled",
    description: null,
    messageTemplate: null,
    triggerType: null,
    keywords: [],
    commentReplies: [
        "Done! Check your inbox 📬",
        "Just sent it 😊 Check your messages!",
        "Your link is on the way 🚀 Check your DMs",
        "Sent successfully ✨ Go check your inbox!",
        "All set 🙌 Check your messages 📩"
    ],
    targetContentId: null,
    targetContentType: null,
    targetContentUrl: null,
    targetThumbnailUrl: null,
    isActive: false,
    createdAt: null,
    updatedAt: null,
    instaAccount: null,
    conversationStarter: {
        message: `Hey there! 👋

So glad you're here — thanks so much for your interest 😊

Just click below, and I’ll send you the link in a moment!
`,
        buttonText: "Sure, send it!"
    },
    convertToFollower: false,
    convertToFollowerMessage: {
        message: `Oh no! Looks like you're not following me yet 👀

It would mean a lot if you could visit my profile and hit that follow button 😁

Once you're done, click the "I'm Following" button below and I'll send it right away ✨
`
        , buttons: [{
            text: "Visit Profile",
        }, {
            text: "I'm Following",
        }]
    },
    responseFlow: [
        {
            type: "TEXT",

            attachment: {
                type: "template",

                payload: {
                    template_type: "button",

                    text: "",

                    buttons: []
                }

            }

        }
    ]
};

function reducer(
    state: AutomationBuilderState,
    action: Action
): AutomationBuilderState {
    switch (action.type) {
        case "PATCH_STATE":
            return {
                ...state,
                ...action.payload,
            };
        default:
            return state;
    }
}

interface AutomationBuilderContextValue {
    state: AutomationBuilderState;
    updateBuilder: (
        payload: Partial<AutomationBuilderState>
    ) => void;
    saveAutomation: () => void;
    /** Saves and resolves once the backend has the latest state. */
    saveAutomationAsync: () => Promise<unknown>;
    /** The last error from turning the automation on or off, if any. */
    toggleError: unknown;
    deleteAutomation: () => void;
    toggleAutomation: () => void;
    togglePending: boolean
    savePending: boolean
    deletePending: boolean
}

export const AutomationBuilderContext =
    createContext<AutomationBuilderContextValue | null>(null);

interface ProviderProps {
    children: React.ReactNode;
    initialState?: Partial<AutomationBuilderState>;
}

export function AutomationBuilderProvider({
    children,
    initialState
}: ProviderProps) {
    const [state, dispatch] = useReducer(
        reducer,
        {
            ...defaultState,
            ...initialState,
        }
    );

    const params = useParams()
    const automationId = params.id as string
    const router = useRouter()
    const queryClient = useQueryClient()

    // Latest state for mutation callbacks, without re-creating them on every keystroke.
    // Layout effect: updated right after commit, before the next click is handled.
    const stateRef = useRef(state)
    useLayoutEffect(() => {
        stateRef.current = state
    }, [state])

    // Invalidate rather than subscribe: the editor no longer fetches the whole
    // automations list just to be able to refresh it. Active queries refetch at
    // once; the list refetches the next time a page shows it.
    const refreshAutomations = useCallback(() => {
        queryClient.invalidateQueries({ queryKey: ["automation", automationId] })
        queryClient.invalidateQueries({ queryKey: ["automations"] })
    }, [queryClient, automationId])

    const toggleMutation = useMutation({
        mutationFn: () => toggleAutomationApi(automationId),
        onSuccess: refreshAutomations,
        onError: () => {
            // Undo the optimistic switch flip.
            dispatch({
                type: "PATCH_STATE",
                payload: {
                    isActive: !stateRef.current.isActive
                },
            })
        }
    });

    const saveMutation = useMutation({
        mutationFn: () => updateAutomationApi(automationId, stateRef.current),
        onSuccess: refreshAutomations
    });

    const deleteMutation = useMutation({
        mutationFn: () => deleteAutomationApi(automationId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["automations"] })
            router.push("/automations");
        }
    });

    // dispatch is stable, so updateBuilder is too.
    const updateBuilder = useCallback(
        (payload: Partial<AutomationBuilderState>) =>
            dispatch({ type: "PATCH_STATE", payload }),
        []
    );

    const { mutate: save, mutateAsync: saveAsync } = saveMutation;
    const { mutate: toggle } = toggleMutation;
    const { mutate: remove } = deleteMutation;

    const value = useMemo<AutomationBuilderContextValue>(
        () => ({
            state,
            updateBuilder,
            saveAutomation: () => save(),
            saveAutomationAsync: () => saveAsync(),
            toggleError: toggleMutation.error,
            deleteAutomation: () => remove(),
            toggleAutomation: () => toggle(),
            togglePending: toggleMutation.isPending,
            savePending: saveMutation.isPending,
            deletePending: deleteMutation.isPending,
        }),
        [
            state,
            updateBuilder,
            save,
            saveAsync,
            toggle,
            remove,
            toggleMutation.error,
            toggleMutation.isPending,
            saveMutation.isPending,
            deleteMutation.isPending,
        ]
    );

    return (
        <AutomationBuilderContext.Provider value={value}>
            {children}
        </AutomationBuilderContext.Provider>
    );
}
