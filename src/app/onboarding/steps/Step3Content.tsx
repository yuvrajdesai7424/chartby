import { User01 } from "@untitledui/icons";
import { Select } from "@/components/base/select/select";
import { brokerList } from "@/constants/common";

interface Step3Props {
    setBroker: (value: string) => void;
}

export default function Step3Content({ setBroker }: Step3Props) {
    return (
        <div className="">
            <Select 
                label="Broker name" 
                placeholder="Select broker" 
                placeholderIcon={User01} 
                items={brokerList}
                onSelectionChange={(id) => setBroker(id as string)}
            >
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