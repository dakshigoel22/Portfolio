"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { FiMessageCircle, FiSend } from "react-icons/fi";

type Msg = { role: "user" | "assistant"; content: string; sources?: { title: string; href: string }[] };

const STARTERS = ["What is Zero-Bluff RAG?", "What has Dakshi built with agents?", "What did Dakshi do at The Real Brokerage?"];

export function Chat({ id }: { id: string }) {
  const [log, setLog] = useState<Msg[]>([]);
  const [busy, setBusy] = useState(false);
  const [text, setText] = useState("");
  const box = useRef<HTMLDivElement>(null);

  async function send(message: string) {
    if (!message.trim() || busy) return;
    const history = log.map(({ role, content }) => ({ role, content }));
    setLog((l) => [...l, { role: "user", content: message }]);
    setText("");
    setBusy(true);
    let reply: Msg;
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, history }),
      });
      const data = await res.json();
      reply = { role: "assistant", content: data.reply ?? data.error, sources: data.sources };
    } catch {
      reply = { role: "assistant", content: "I could not reach the site. Check your connection and ask again." };
    }
    setLog((l) => [...l, reply]);
    setBusy(false);
    // Show the question and the start of its answer, without moving the page.
    requestAnimationFrame(() => {
      const asked = box.current?.querySelectorAll<HTMLElement>(".me");
      if (box.current && asked?.length) box.current.scrollTop = asked[asked.length - 1].offsetTop - box.current.offsetTop;
    });
  }

  return (
    <div className="chat">
      <div className="who"><span className="bot"><FiMessageCircle aria-hidden /></span>Ask Dakshi AI</div>
      <div ref={box} className="log" role="log" aria-live="polite">
        <div className="msg">Ask about my projects or work. I answer from this site and link to where it says so.</div>
        {log.map((m, i) => (
          <div key={i} className={m.role === "user" ? "msg me" : "msg"}>
            {m.content}
            {m.sources?.length ? (
              <span className="sources">{m.sources.map((s) => <Link key={s.title} href={s.href}>{s.title}</Link>)}</span>
            ) : null}
          </div>
        ))}
        {busy && <div className="msg">Looking…</div>}
      </div>
      {log.length === 0 && (
        <div className="chips">{STARTERS.map((s) => <button type="button" key={s} onClick={() => send(s)}>{s}</button>)}</div>
      )}
      <form onSubmit={(e) => { e.preventDefault(); send(text); }}>
        <label htmlFor={id} className="sr-only">Your question</label>
        <input id={id} value={text} maxLength={300} onChange={(e) => setText(e.target.value)} placeholder="Ask a question" />
        <button type="submit" disabled={busy} aria-label="Send"><FiSend aria-hidden /></button>
      </form>
      <small>Answers come from this site and can be wrong. Follow the links to check.</small>
    </div>
  );
}
