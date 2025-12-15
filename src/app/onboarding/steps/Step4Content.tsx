import { Award01 } from "@untitledui/icons";

export default function Step4Content() {
    return (
        <div className="flex flex-col gap-6">
            {["Feature name", "Feature name", "Feature name"].map((title, idx) => (
                <div key={idx} className="flex items-center gap-3 rounded-xl border border-primary bg-primary px-4 py-3 shadow-xs">
                    <div className="flex h-12 w-12 items-center justify-center rounded-[10px] border border-primary">
                        <Award01 size={24} />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-secondary">{title}</p>
                        <p className="text-xs text-secondary/80">Insert feature description here</p>
                    </div>
                </div>
            ))}
        </div>
    );
}