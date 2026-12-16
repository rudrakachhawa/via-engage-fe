import type { Metadata } from "next";

import { Navbar } from "@/components/marketing/navbar";
import { PricingSection } from "@/components/marketing/pricing-section";
import { SiteFooter } from "@/components/marketing/site-footer";

export const metadata: Metadata = {
    title: "Pricing · ezzzDM",
    description: "ezzzDM plans: start free with 1,000 automation runs a month, or go Pro or Growth for more runs, accounts and the follow check.",
};

export default function PricingPage() {
    return (
        <>
            <Navbar />
            <main className="container-app">
                <PricingSection as="h1" />
            </main>
            <SiteFooter />
        </>
    );
}
