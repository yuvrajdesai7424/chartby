import React from "react";
import { useTheme } from "next-themes";

const ThemeImage = () => {
    const { resolvedTheme } = useTheme();
    return (
        <img
            src={resolvedTheme === "dark" ? "/assets/images/auth-split-img-dark.webp" : "/assets/images/auth-split-img.webp"}
            className="absolute inset-0 size-full object-cover"
            alt="Decorative spiral background pattern"
        />
    );
};

export default ThemeImage;
