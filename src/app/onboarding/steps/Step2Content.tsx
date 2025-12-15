import { TRADER_EXPERIENCE_OPTIONS } from "@/constants/common";
import ExperiencedIcon from "@/svg/ExperiencedIcon";
import ExpertIcon from "@/svg/ExpertIcon";
import IntermediateIcon from "@/svg/IntermediateIcon";
import NewbieIcon from "@/svg/NewbieIcon";

const experienceIconMap = {
    newbie: NewbieIcon,
    intermediate: IntermediateIcon,
    experienced: ExperiencedIcon,
    expert: ExpertIcon,
} as const;

interface Step2Props {
    experience: string | null;
    setExperience: (value: string | null) => void;
}

export default function Step2Content({ experience, setExperience }: Step2Props) {
    return (
        <div className="grid grid-cols-1 gap-x-3 gap-y-6 sm:grid-cols-2">
            {TRADER_EXPERIENCE_OPTIONS.map((opt) => {
                const active = experience === opt.id;
                const Icon = experienceIconMap[opt.iconKey];

                return (
                    <button
                        key={opt.id}
                        type="button"
                        onClick={() => setExperience(opt.id)}
                        className={`flex flex-col items-center justify-center rounded-xl border px-4 py-5 text-sm transition ${
                            active
                                ? "bg-brand/10 border-brand"
                                : "border-primary bg-primary text-secondary "
                        }`}
                    >
                        {/* SVG icon */}
                        <div className="text-brand mb-3 flex h-auto w-24 items-center justify-center rounded-full bg-secondary/20">
                            <Icon />
                        </div>
                        <span>{opt.label}</span>
                    </button>
                );
            })}
        </div>
    );
}