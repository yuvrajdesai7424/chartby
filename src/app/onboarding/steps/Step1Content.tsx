import { Input } from "@/components/base/input/input";
import { Select } from "@/components/base/select/select";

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

interface Step1Props {
    fullName: string;
    setFullName: (value: string) => void;
    setCurrency: (value: string) => void;
    setTimezone: (value: string) => void;
}

export default function Step1Content({ fullName, setFullName, setCurrency, setTimezone }: Step1Props) {
    return (
        <div className="flex flex-col gap-6">
            <Input label="Full name" value={fullName} onChange={setFullName} placeholder="Enter your full name" />
            <Select label="Display account currency" placeholder="Select currency" items={items} onSelectionChange={(id) => setCurrency(id as string)}>
                {(item) => (
                    <Select.Item
                        id={item.id}
                        key={item.id}
                        supportingText={item.supportingText}
                        isDisabled={item.isDisabled}
                        icon={item.icon}
                        avatarUrl={item.avatarUrl}
                    >
                        {item.label}
                    </Select.Item>
                )}
            </Select>
            <Select label="Timezone" placeholder="Select timezone" items={timeszones} onSelectionChange={(id) => setTimezone(id as string)}>
                {(item) => (
                    <Select.Item
                        id={item.id}
                        key={item.id}
                        supportingText={item.supportingText}
                        isDisabled={item.isDisabled}
                        icon={item.icon}
                        avatarUrl={item.avatarUrl}
                    >
                        {item.label}
                    </Select.Item>
                )}
            </Select>
        </div>
    );
}