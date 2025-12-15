import React from "react";

interface StepHeaderProps {
    title: string;
    subtitle: string;
}
const StepHeader = ({ title, subtitle }: StepHeaderProps) => {
    return (
        <header>
            <h1 className="text-display-xs font-semibold text-primary sm:text-2xl sm:text-secondary">{title}</h1>
            <p className="text-md font-semibold text-secondary sm:text-sm sm:text-secondary/80">{subtitle}</p>
        </header>
    );
};

export default StepHeader;
