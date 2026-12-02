"use client";

import { useEffect, useState } from "react";

// Renders a safe fallback during prerender, then the real year after load.
export function FooterYear({ fallback = "2026" }: { fallback?: string }) {
    const [year, setYear] = useState<string>(fallback);

    useEffect(() => {
        setYear(String(new Date().getFullYear()));
    }, []);

    return <span suppressHydrationWarning>{year}</span>;
}