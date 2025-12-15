"use client";

import React from "react";
import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "@/components/base/buttons/button";
import type { RootState } from "@/store";
import { setTheme } from "@/store/slices/themeSlice";

export function HomeScreen() {
    const { setTheme: setNextTheme, resolvedTheme } = useTheme();
    const dispatch = useDispatch();
    const router = useRouter();

    const mode = useSelector((state: RootState) => state.theme.mode);

    const changeTheme = (value: "light" | "dark" | "system") => {
        setNextTheme(value);
        dispatch(setTheme(value));
    };

    return (
        <React.Fragment>
            <div className={`flex min-h-screen flex-col items-center justify-center gap-8 bg-primary transition-colors`}>
                {/* <h1 className="text-2xl font-semibold">Choose Theme</h1>
                <div className="flex gap-4">
                    <ThemeButton label="Light" active={mode === "light"} onClick={() => changeTheme("light")} />

                    <ThemeButton label="Dark" active={mode === "dark"} onClick={() => changeTheme("dark")} />

                    <ThemeButton label="System" active={mode === "system"} onClick={() => changeTheme("system")} />
                </div> */}

                {/* Commented Toggle Theme Button */}
                {/*
                <button
                    onClick={() =>
                        changeTheme(
                            resolvedTheme === "dark" ? "light" : "dark"
                        )
                    }
                    className="px-6 py-3 rounded-lg border"
                >
                    Toggle Theme
                </button>
                */}

                {/* Auth Buttons */}
                <div className="mt-6 flex gap-4">
                    <Button type="submit" size="lg" href="/login">
                        Login
                    </Button>
                    <Button type="submit" size="lg" href="/signup">
                        Signup
                    </Button>
                </div>

                {/* {mode === "system" && (
                    <p className="text-sm opacity-70">
                        System is currently: <strong>{resolvedTheme}</strong>
                    </p>
                )} */}
            </div>
        </React.Fragment>
    );
}

function ThemeButton({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            className={`rounded-lg border px-6 py-3 transition ${active ? "bg-secondary text-primary" : "bg-transparent hover:bg-secondary"} `}
        >
            {label}
        </button>
    );
}
