"use client";

import { ReactNode, useEffect, useState } from "react";
import { useTheme } from "next-themes";

export default function ThemeReadyProvider({
    children,
}: {
    children: ReactNode;
}) {
    const { resolvedTheme } = useTheme();
    const [ready, setReady] = useState(false);

    useEffect(() => {
        if (resolvedTheme) {
            setReady(true);
        }
    }, [resolvedTheme]);

    if (!ready) return null;

    return <>{children}</>;
}
