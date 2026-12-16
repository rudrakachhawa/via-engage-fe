import { Logo } from "@/components/brand/logo";

export function AuthHeader() {
    return (
        <aside className="relative flex flex-col justify-between overflow-hidden bg-rail px-6 py-6 text-white md:px-10 md:py-10 lg:min-h-screen">
            <Logo tone="light" size={32} />

            <div className="hidden lg:block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src="/brand/owl-light.png"
                    alt=""
                    width={96}
                    height={96}
                    className="mb-8 opacity-95"
                />
                <p className="max-w-[16ch] font-display text-5xl font-bold leading-[1.04] tracking-[-0.035em]">
                    Your comments, <span className="owl-mark">watched</span> while you sleep.
                </p>
                <p className="mt-5 max-w-[40ch] text-base leading-7 text-rail-text">
                    Auto DMs, comment replies and DM replies for Instagram, sent safely
                    through a queue that respects Meta&apos;s limits. Lead generation and
                    scheduled posting are coming soon.
                </p>
            </div>

            <p className="hidden text-sm text-rail-text lg:block">
                Built on Instagram&apos;s official API.
            </p>
        </aside>
    );
}
