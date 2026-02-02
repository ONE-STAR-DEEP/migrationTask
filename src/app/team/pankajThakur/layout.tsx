import type { ReactNode } from "react";
import "@/styles/pagescss/pankajThakur.css";

export default function PankajProfileLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      {/* Page wrapper */}
      <section
        className="background-position-center-top"
        style={{
          backgroundImage:
            "url(/img/vertical-line-bg-small-medium-gray.svg)",
        }}
      >
        {children}
      </section>
    </>
  );
}
