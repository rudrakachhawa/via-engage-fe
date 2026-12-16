"use client";
import {
    CheckCircle2,
    Loader2,
    Mail,
    Send,
} from "lucide-react";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea, fieldClassName } from "@/components/ui/input";
import { PageHeader } from "@/components/layout/page-header";

async function submitContactForm(data: {
    name: string;
    email: string;
    subject: string;
    message: string;
}) {
    // Send request with axios
    const res = await axios.post("https://flow.sokt.io/func/scri3keJfcgN", data, {
        headers: { "Content-Type": "application/json" },
    });
    return res.data;
}

export default function ContactUsPage() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        subject: "General Inquiry",
        message: "",
    });

    const {
        mutate,
        status,
        isError,
        isSuccess,
        reset,
    } = useMutation({
        mutationFn: submitContactForm,
    });

    function handleChange(
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        mutate(form);
    }

    const isFormComplete =
        form.name.trim() !== "" &&
        form.email.trim() !== "" &&
        form.subject.trim() !== "" &&
        form.message.trim() !== "";

    const isLoading = status === "pending";

    return (
        <div className="flex flex-col gap-8">
            <PageHeader
                title="Contact us"
                description="Questions, a bug, or an idea for ezzzDM? Send us a message and we'll reply by email."
            />

            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
                <section className="rounded-[16px] border border-border bg-card p-5 shadow-[var(--shadow-sm)] md:p-7">
                    {isSuccess ? (
                        <div className="flex flex-col items-center py-10 text-center" role="status">
                            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-success-soft text-success">
                                <CheckCircle2 className="h-6 w-6" aria-hidden />
                            </span>
                            <h2 className="mt-4 text-lg font-semibold">Message sent</h2>
                            <p className="mt-1 max-w-[40ch] text-sm leading-6 text-muted-foreground">
                                Thanks for reaching out. We&apos;ll reply to {form.email || "your email"} as soon as we can.
                            </p>
                            <Button
                                variant="secondary"
                                className="mt-6"
                                onClick={() => {
                                    setForm({
                                        name: "",
                                        email: "",
                                        subject: "General Inquiry",
                                        message: "",
                                    });
                                    reset();
                                }}
                            >
                                Send another message
                            </Button>
                        </div>
                    ) : (
                        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                <div>
                                    <Label htmlFor="contact-name">Name</Label>
                                    <Input
                                        id="contact-name"
                                        type="text"
                                        name="name"
                                        autoComplete="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        required
                                        className="h-11"
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="contact-email">Email</Label>
                                    <Input
                                        id="contact-email"
                                        type="email"
                                        name="email"
                                        autoComplete="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        required
                                        className="h-11"
                                    />
                                </div>
                            </div>

                            <div>
                                <Label htmlFor="contact-subject">Subject</Label>
                                <select
                                    id="contact-subject"
                                    name="subject"
                                    value={form.subject}
                                    onChange={handleChange}
                                    required
                                    className={`${fieldClassName} h-11`}
                                >
                                    <option>General Inquiry</option>
                                    <option>Technical Support</option>
                                    <option>Billing Question</option>
                                    <option>Enterprise Solutions</option>
                                </select>
                            </div>

                            <div>
                                <Label htmlFor="contact-message">Message</Label>
                                <Textarea
                                    id="contact-message"
                                    rows={6}
                                    name="message"
                                    value={form.message}
                                    onChange={handleChange}
                                    required
                                    className="min-h-[160px]"
                                />
                            </div>

                            {isError && (
                                <p role="alert" className="rounded-[10px] bg-danger-soft px-4 py-3 text-sm font-medium text-danger">
                                    Your message didn&apos;t send. Check your connection and try again, or email support@ezzzdm.org.
                                </p>
                            )}

                            <div className="flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
                                <p className="text-xs text-muted-foreground">All fields are required.</p>
                                <Button
                                    type="submit"
                                    size="lg"
                                    disabled={isLoading || !isFormComplete}
                                >
                                    {isLoading ? (
                                        <>
                                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                                            Sending…
                                        </>
                                    ) : (
                                        <>
                                            Send message
                                            <Send className="h-4 w-4" aria-hidden />
                                        </>
                                    )}
                                </Button>
                            </div>
                        </form>
                    )}
                </section>

                <aside className="flex flex-col gap-4">
                    <a
                        href="mailto:support@ezzzdm.org"
                        className="group flex items-start gap-4 rounded-[16px] bg-rail p-5 text-white transition-colors hover:bg-rail-raised"
                    >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-accent text-ink">
                            <Mail className="h-5 w-5" aria-hidden />
                        </span>
                        <span className="min-w-0">
                            <span className="block font-semibold">Email us directly</span>
                            <span className="mt-1 block truncate text-sm text-rail-text group-hover:text-white">
                                support@ezzzdm.org
                            </span>
                        </span>
                    </a>

                </aside>
            </div>
        </div>
    );
}
