"use client";

import { Mail01 } from "@untitledui/icons";
import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";
import { VideoPlayer } from "@/components/base/video-player/video-player";
import { Button } from "@/components/base/buttons/button";
import LightLogoIcon from "@/svg/LightLogoIcon";
import LogoIcon from "@/svg/LogoIcon";
import { ChartbyLogo } from "@/components/foundations/logo/chartby-logo";

export default function OnboardingVideoPage() {
    const router = useRouter();
    const { resolvedTheme } = useTheme();

    return (
        // 1. Main container: Fixed to viewport, dark background.
        <div className="flex h-screen w-screen justify-center bg-gray-950 text-white"> 
            
            {/* 2. Inner content area: Allows vertical scrolling if content exceeds viewport height. */}
            <div className="flex w-full max-w-5xl flex-col items-center gap-10 overflow-y-auto px-6 py-12 md:px-10">
                
                {/* HEADER / BRAND (remains visible at top) */}
                <div className="flex flex-col items-center gap-3 text-center">
                    <div className="flex items-center gap-2.5">
                        {/* Ensure correct logo based on resolved theme if using theme logic */}
                        <div>{resolvedTheme === "dark" ? <ChartbyLogo /> : <ChartbyLogo />}</div>
                    </div>

                    <div className="space-y-1">
                        <h1 className="text-2xl font-semibold text-white">Watch this 90 sec video</h1>
                        <p className="text-sm text-white/80">You’ll learn how to use Chartby to maximise profits.</p>
                    </div>
                </div>

                {/* VIDEO CARD */}
                <div className="w-full flex items-center justify-center">
                        {/* Real video element */}
                     <VideoPlayer
            size="md"
            src="https://www.untitledui.com/videos/untitled-ui-demo.mp4"
            thumbnailUrl="https://www.untitledui.com/base/video-thumbnail.webp"
            className="aspect-video w-full max-w-140 overflow-hidden rounded-lg"
        />
                </div>

                {/* CONTINUE BUTTON */}
                <Button size="lg" className="bg-brand w-40 text-white hover:opacity-90" onClick={() => router.push("/dashboard")}>
                    Continue
                </Button>

                {/* FOOTER */}
                <div className="flex w-full items-center justify-between text-[11px] text-white/70 mt-auto">
                    <span>© Chartby 2025</span>
                    <span className="inline-flex items-center gap-1">
                        <Mail01 size={14} />
                        support@chartby.com
                    </span>
                </div>
            </div>
        </div>
    );
}