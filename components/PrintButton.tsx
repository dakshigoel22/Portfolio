"use client";
import { useEffect } from "react";
import { FiDownload } from "react-icons/fi";

const openAll = () => document.querySelectorAll("details").forEach((d) => (d.open = true));

// Opens every role first, so the printed copy is complete. The browser's dialog can save it as a PDF.
export function PrintButton() {
  // Also covers printing from the browser's own menu.
  useEffect(() => {
    addEventListener("beforeprint", openAll);
    return () => removeEventListener("beforeprint", openAll);
  }, []);
  return (
    <button type="button" className="btn" onClick={() => { openAll(); print(); }}>
      <FiDownload aria-hidden />Print or save as PDF
    </button>
  );
}
