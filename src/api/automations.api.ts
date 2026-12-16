"use client"
import api from "@/lib/interceptor";
import type { AutomationBuilderState } from "@/context/automation-builder-context";
import type { Automation, AutomationMutationResponse } from "@/types/api";

/**
 * Create a new automation.
 * @param {object} data - The automation data to create
 * @returns {Promise<Automation>}
 */
export async function createAutomationApi(data: Partial<AutomationBuilderState>): Promise<Automation> {
    const response = await api.post(
        "/automation/",
        data
    );
    return response.data.automation;
}

/**
 * Get all automations for the user's IG account.
 * @returns {Promise<Automation[]>}
 */
export async function getAutomationsApi(): Promise<Automation[]> {
    const response = await api.get("/automation/");
    return response.data.automations;
}

/**
 * Get a single automation by ID.
 * @param {string} id - The automation ID
 * @returns {Promise<Automation>}
 */
export async function getAutomationByIdApi(id: string): Promise<Automation> {
    const response = await api.get(`/automation/${id}`);
    return response.data.automation;
}

/**
 * Update an existing automation.
 * @param {string} id - The automation ID
 * @param {object} data - The fields to update
 * @returns {Promise<AutomationMutationResponse>}
 */
export async function updateAutomationApi(id: string, data: Partial<AutomationBuilderState>): Promise<AutomationMutationResponse> {
    const response = await api.put(
        `/automation/${id}`,
        data
    );
    return response.data;
}

/**
 * Delete an automation by ID.
 * @param {string} id - The automation ID
 * @returns {Promise<{ message: string }>}
 */
export async function deleteAutomationApi(id: string): Promise<{ message: string }> {
    const response = await api.delete(`/automation/${id}`);
    return response.data;
}

/**
 * Pause or resume an automation (toggle).
 * @param {string} id - The automation ID
 * @returns {Promise<AutomationMutationResponse>}
 */
export async function toggleAutomationApi(id: string): Promise<AutomationMutationResponse> {
    const response = await api.patch(
        `/automation/${id}/toggle`,
        {}
    );
    return response.data;
}