"use client";

import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { GoogleIcon } from "@/components/icons/google-icon";
import { Button } from "@/components/ui/button";

import { useAuthCta } from "./use-auth-cta";

// "/#..." so the section links also work from other pages, such as /pricing.
const links = [
    { href: "/#features", label: "Features" },
    { href: "/#how-it-works", label: "How it works" },
    { href: "/#safety", label: "Safety" },
    { href: "/pricing", label: "Pricing" },
    { href: "/privacy-policy", label: "Privacy" },
];

export function Navbar() {
    const { isAuthenticated, go } = useAuthCta();

    return (
        <header className="sticky top-0 z-50 border-b border-white/15 bg-rail">
            <div className="container-app flex h-16 items-center justify-between gap-6">
                <div className="flex items-center gap-10">
                    <Logo tone="light" size={30} />

                    <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
                        {links.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="rounded-md text-[15px] font-semibold text-white/90 transition-colors hover:text-accent"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                </div>

                <Button variant="accent" onClick={go}>
                    {!isAuthenticated && <GoogleIcon />}
                    {isAuthenticated ? (
                        "Go to dashboard"
                    ) : (
                        <>
                            <span className="sm:hidden">Sign in</span>
                            <span className="hidden sm:inline">Continue with Google</span>
                        </>
                    )}
                </Button>
            </div>
        </header>
    );
}
