import type { ReactNode } from "react";
import "@/styles/pagescss/service/style.css";
import "@/styles/pagescss/home/style.css";
import "@/styles/pagescss/design.css";

export default function DesignLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <section
        >
            {children}
        </section>
    );
}
