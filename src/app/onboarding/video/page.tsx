"use client";

import { Mail01 } from "@untitledui/icons";
import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";
import { Button } from "@/components/base/buttons/button";
import { VideoPlayer } from "@/components/base/video-player/video-player";
import { ChartbyLogo } from "@/components/foundations/logo/chartby-logo";

export default function OnboardingVideoPage() {
    const router = useRouter();
    const { resolvedTheme } = useTheme();

    return (
        <section className="flex min-h-screen w-full bg-primary pt-10">
            {/* === MAIN CONTENT === */}
            <div className="flex w-full flex-col bg-primary">
                {/* CENTER CONTENT */}
                <div className="flex flex-1 justify-center px-4 py-12 md:items-center lg:px-8 lg:py-0">
                    <div className="flex w-180 flex-col gap-10">
                        <div className="flex flex-col items-center gap-6 text-center">
                            <ChartbyLogo />
                            <div className="flex flex-col">
                                <h1 className="text-4xl font-medium text-primary md:text-display-sm">Watch this 90 sec video</h1>
                                <p className="text-md font-semibold text-secondary">You’ll learn how to use Chartby to maximise profits.</p>
                            </div>
                        </div>
                        {/* ACTION */}
                        <div className="flex items-center justify-center">
                            <Button size="xl" className="w-3xs" onClick={() => router.push("/dashboard")}>
                                Continue
                            </Button>
                        </div>

                        {/* VIDEO */}
                        <div className="flex justify-center">
                            <VideoPlayer
                                size="md"
                                src="https://www.untitledui.com/videos/untitled-ui-demo.mp4"
                                thumbnailUrl="https://www.untitledui.com/base/video-thumbnail.webp"
                                className="aspect-video w-full overflow-hidden rounded-xl"
                            />
                        </div>
                    </div>
                </div>

                {/* FOOTER */}
                <footer className="flex justify-between p-8 pt-11">
                    <p className="text-sm text-tertiary">© Chartby 2025</p>

                    <a href="mailto:support@chartby.com" className="flex items-center gap-2 text-sm text-tertiary">
                        <Mail01 className="size-4 text-fg-quaternary" />
                        support@chartby.com
                    </a>
                </footer>
            </div>
        </section>
    );
}
