"use client";
import { FiDownload } from "react-icons/fi";

// Opens every role first, so the printed copy is complete. The browser's dialog can save it as a PDF.
export function PrintButton() {
  return (
    <button type="button" className="btn" onClick={() => { document.querySelectorAll("details").forEach((d) => (d.open = true)); print(); }}>
      <FiDownload aria-hidden />Print or save as PDF
    </button>
  );
}
