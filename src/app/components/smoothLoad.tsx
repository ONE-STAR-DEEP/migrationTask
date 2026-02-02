"use client";
import { useEffect } from "react";

export default function RemoveOverlayOnLoad() {
  useEffect(() => {
    const overlay = document.getElementById("page-transition");
    overlay?.classList.remove("active");
  }, []);

  return null;
}
