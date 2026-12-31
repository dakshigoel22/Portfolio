"use client";
import { useEffect, useRef, useState } from "react";
import { FiMessageCircle, FiX } from "react-icons/fi";
import { Chat } from "./Chat";

export function ChatButton() {
  const [open, setOpen] = useState(false);
  const [used, setUsed] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (open) document.getElementById("ask-panel")?.focus();
  }, [open]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      if (document.activeElement?.closest(".panel")) button.current?.focus();
    };
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, []);
  return (
    <>
      {/* Kept mounted once opened, so the conversation survives closing the panel. */}
      {used && <div className="panel" id="chat-panel" hidden={!open}><Chat id="ask-panel" /></div>}
      <button ref={button} type="button" className="btn fab" aria-controls="chat-panel" aria-label={open ? "Close chat" : "Ask Dakshi AI"} aria-expanded={open}
        onClick={() => { setOpen(!open); setUsed(true); }}>
        {open ? <FiX aria-hidden /> : <FiMessageCircle aria-hidden />}<span>{open ? "Close" : "Ask Dakshi AI"}</span>
      </button>
    </>
  );
}
