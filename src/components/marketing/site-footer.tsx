"use client";

import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { GoogleIcon } from "@/components/icons/google-icon";
import { Button } from "@/components/ui/button";

import { useAuthCta } from "./use-auth-cta";

export function SiteFooter() {
    const { isAuthenticated, go } = useAuthCta();

    return (
        <footer className="bg-rail text-rail-text">
            <div className="container-app py-16 md:py-20">
                <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
                    <h2 className="max-w-[18ch] font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-white md:text-5xl">
                        Let the owl watch your comments.
                    </h2>
                    <Button variant="accent" size="lg" onClick={go}>
                        {!isAuthenticated && <GoogleIcon />}
                        {isAuthenticated ? "Go to dashboard" : "Continue with Google"}
                    </Button>
                </div>

                <div className="mt-16 flex flex-col gap-6 border-t border-white/10 pt-8 text-sm md:flex-row md:items-center md:justify-between">
                    <Logo tone="light" size={24} />
                    <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
                        <Link href="/pricing" className="hover:text-white">
                            Pricing
                        </Link>
                        <Link href="/privacy-policy" className="hover:text-white">
                            Privacy policy
                        </Link>
                        <a href="mailto:support@ezzzdm.org" className="hover:text-white">
                            support@ezzzdm.org
                        </a>
                    </nav>
                    <p>© {new Date().getFullYear()} ezzzDM</p>
                </div>
            </div>
        </footer>
    );
}
