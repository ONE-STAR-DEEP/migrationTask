import type { ReactNode } from "react";
import "@/styles/pagescss/sumeetVerma.css";

export default function ProfileLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      {children}
    </>
  );
}
