"use client";

import { Mail01 } from "@untitledui/icons";
import { useRouter } from "next/navigation";
import { Button } from "@/components/base/buttons/button";
import { ChartbyLogo } from "@/components/foundations/logo/chartby-logo";

export default function OnboardingPage() {
    const router = useRouter();

    return (
        <div className="relative min-h-screen w-full overflow-hidden bg-primary">
            {/* LEFT HALF */}
            <div className="conic-gradient-primary pointer-events-none absolute top-0 left-0 h-full w-1/2 scale-x-[-1]" />

            {/* RIGHT HALF (mirrored) */}
            <div className="conic-gradient-primary pointer-events-none absolute top-0 right-0 h-full w-1/2" />

            {/* MAIN CONTENT */}
            <div className="relative z-10 flex min-h-screen flex-col items-center justify-center gap-10 text-center">
                <div className="flex flex-col items-center justify-center gap-10">
                    <ChartbyLogo />
                    <div>
                        <h1 className="text-display-md font-medium text-primary">Welcome to Chartby</h1>

                        <p className="max-w-md text-md font-semibold text-secondary">The only tool you need to become a profitable trader.</p>
                    </div>
                </div>

                <Button size="md" onClick={() => router.push("/onboarding/steps")}>
                    Continue
                </Button>
            </div>

            {/* FOOTER */}
            <footer className="absolute right-6 bottom-6 left-6 z-10 hidden items-center justify-between lg:flex">
                <p className="text-sm text-tertiary">© Chartby 2025</p>

                <a href="mailto:support@chartby.com" className="flex items-center gap-2 text-sm text-tertiary">
                    <Mail01 className="size-4 text-fg-quaternary" />
                    support@chartby.com
                </a>
            </footer>
        </div>
    );
}
