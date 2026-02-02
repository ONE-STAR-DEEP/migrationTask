import type { Metadata } from "next";
import "@/styles/pagescss/career.css";

export const metadata: Metadata = {
    title: "Build Your Career with ThaverTech – Join Our Team Now",
    description:
        "Explore current job openings at Thaver Tech Pvt Ltd. Apply now for roles in design, development, marketing & more and kick-start your career.",
    keywords: ["career"],
    alternates: {
        canonical: "https://www.thavertech.com/career.html",
    },
};

export default function CareerLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            {/* Page-specific CSS from public */}
            <link rel="stylesheet" href="/css/form.css" />
            {children}
        </>
    );
}
