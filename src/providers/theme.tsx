"use client";

import { ThemeProvider } from "next-themes";
import ThemeReadyProvider from "./ThemeReadyProvider";

const Theme = ({ children }: { children: React.ReactNode }) => {
    return (
        <ThemeProvider
            attribute="class"
            value={{
                light: "light-mode",
                dark: "dark-mode",
            }}
            defaultTheme="system"
            enableSystem
            storageKey="theme"
            disableTransitionOnChange
        >
            <ThemeReadyProvider>{children}</ThemeReadyProvider>
        </ThemeProvider>
    );
};

export default Theme;
