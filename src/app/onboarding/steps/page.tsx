"use client";

import { useEffect, useMemo, useState } from "react";
import { Award01, Mail01, User01 } from "@untitledui/icons";
import { useTheme } from "next-themes";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "@/components/base/buttons/button";
import { Input } from "@/components/base/input/input";
import { ProgressBar } from "@/components/base/progress-indicators/progress-indicators";
import { Select } from "@/components/base/select/select";
import { ChartbyLogo } from "@/components/foundations/logo/chartby-logo";
import ThemeImage from "@/components/main/ThemeImage";
import { TRADER_EXPERIENCE_OPTIONS, brokerList } from "@/constants/common";
// Assuming these are defined here
import ExperiencedIcon from "@/svg/ExperiencedIcon";
import ExpertIcon from "@/svg/ExpertIcon";
import IntermediateIcon from "@/svg/IntermediateIcon";
import NewbieIcon from "@/svg/NewbieIcon";
import Step1Content from "./Step1Content";
import Step2Content from "./Step2Content";
import Step3Content from "./Step3Content";
import Step4Content from "./Step4Content";
import StepHeader from "./StepHeader";

type Step = 1 | 2 | 3 | 4;

const totalSteps: Step = 4;

// Mock data (keep these outside the component if they don't depend on props/state)
const items = [
    { label: "USD", id: "usd" },
    { label: "EUR", id: "eur" },
    { label: "INR", id: "inr" },
];

const timeszones = [
    { label: "IST (UTC+5:30)", id: "IST" },
    { label: "UTC", id: "UTC" },
    { label: "PST", id: "PST" },
];

const experienceIconMap = {
    newbie: NewbieIcon,
    intermediate: IntermediateIcon,
    experienced: ExperiencedIcon,
    expert: ExpertIcon,
} as const;

export default function OnboardingStep() {
    const router = useRouter();
    const { resolvedTheme } = useTheme();
    const [step, setStep] = useState<Step>(1);
    const [fullName, setFullName] = useState("Andy Parker");
    const [currency, setCurrency] = useState("");
    const [timezone, setTimezone] = useState("");
    const [experience, setExperience] = useState<string | null>(null);
    const [broker, setBroker] = useState("Broker name 1");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const progressPercent = (step / totalSteps) * 100;

    const handleNext = () => {
        if (step < totalSteps) {
            setStep((prev) => (prev + 1) as Step);
        } else {
            router.push("/onboarding/video");
        }
    };

    const handleBack = () => {
        if (step > 1) {
            setStep((prev) => (prev - 1) as Step);
        }
    };

    // Define the content for the reusable header based on the current step
    const headerContent = useMemo(() => {
        switch (step) {
            case 1:
                return {
                    title: "Tell us about yourself",
                    subtitle: "It's great to see you here!",
                };
            case 2:
                return {
                    title: "How long have you been a trader?",
                    subtitle: "We'll tailor your experience accordingly.",
                };
            case 3:
                return {
                    title: "Who is your primary broker?",
                    subtitle: "Select only one.",
                };
            case 4:
                return {
                    title: "You're all good to go!",
                    subtitle: "This is the magic we can do together.",
                };
            default:
                return { title: "", subtitle: "" };
        }
    }, [step]);

    // Function to render the current step content
    const renderStepContent = () => {
        switch (step) {
            case 1:
                return <Step1Content fullName={fullName} setFullName={setFullName} setCurrency={setCurrency} setTimezone={setTimezone} />;
            case 2:
                return <Step2Content experience={experience} setExperience={setExperience} />;
            case 3:
                return <Step3Content setBroker={setBroker} />;
            case 4:
                return <Step4Content />;
            default:
                return null;
        }
    };

    return (
        <section className="grid min-h-screen grid-cols-1 bg-primary lg:grid-cols-2">
            {/* LEFT SIDE */}
            <div className="flex flex-col bg-primary">
                {/* TOP BRAND */}
                <header className="p-8">{resolvedTheme === "dark" ? <ChartbyLogo /> : <ChartbyLogo />}</header>

                {/* MAIN CONTENT */}
                <div className="flex flex-1 justify-center px-4 py-12 md:items-center lg:px-8 lg:py-0">
                    <div className="flex w-full flex-col gap-10 sm:max-w-90">
                        <div className="flex w-full max-w-md flex-col gap-8">
                            {/* REUSABLE HEADER */}
                            <StepHeader title={headerContent.title} subtitle={headerContent.subtitle} />

                            {/* STEP CONTENT CONTAINER */}
                            {renderStepContent()}

                            {/* ACTIONS */}
                            <div className="mt-6 flex items-center gap-2">
                                {step > 1 && (
                                    <Button type="button" color="secondary" size="sm" className="px-4" onClick={handleBack}>
                                        Back
                                    </Button>
                                )}

                                <Button type="button" size="sm" onClick={handleNext}>
                                    Continue
                                </Button>
                            </div>
                            {/* PROGRESS BAR + FOOTER */}
                            <div className="flex flex-col gap-3">
                                <div className="flex items-center gap-4 text-xs text-secondary">
                                    <ProgressBar min={0} max={totalSteps} value={step} />
                                    <span className="w-24">
                                        Round {step} of {totalSteps}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <footer className="flex justify-between p-8 pt-11">
                    <p className="text-sm text-tertiary">© Chartby 2025</p>

                    <a href="mailto:help@untitledui.com" className="flex items-center gap-2 text-sm text-tertiary">
                        <Mail01 className="size-4 text-fg-quaternary" />
                        support@chartby.com
                    </a>
                </footer>
            </div>

            {/* RIGHT SIDE IMAGE */}
            <div className="overflow-max-lg:hidden relative z-10 hidden lg:flex">
                <ThemeImage />
            </div>
        </section>
    );
}
