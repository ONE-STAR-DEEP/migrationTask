"use client";

import Link from "next/link";

export function SmoothHardLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    const overlay = document.getElementById("page-transition");
    overlay?.classList.add("active");

    // let browser paint overlay
    requestAnimationFrame(() => {
      window.location.href = href;
    });
  };

  return (
    <Link href={href} className={className} onClick={handleClick}>
      {children}
    </Link>
  );
}
