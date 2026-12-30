"use client";
import { useState } from "react";
import { FiMessageCircle } from "react-icons/fi";

// The working chatbot arrives in phase 4. Until then the panel says so.
export function ChatButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      {open && (
        <div className="panel">
          <div className="chat">
            <div className="who"><span className="bot"><FiMessageCircle aria-hidden /></span>Ask Dakshi AI</div>
            <p>The chatbot is coming soon. For now, <a href="mailto:dakshi22@umd.edu">send an email</a>.</p>
          </div>
        </div>
      )}
      <button type="button" className="btn fab" aria-label="Ask Dakshi AI" aria-expanded={open} onClick={() => setOpen(!open)}>
        <FiMessageCircle aria-hidden /><span>Ask Dakshi AI</span>
      </button>
    </>
  );
}
