'use client';

import { useState } from 'react';
import { Formatiert } from '../../lib/formatierung';
import { parseSse } from '../../lib/sse';
import './chat.css';

// Im Deployment liegt /api hinter derselben CloudFront-Domain (leer = gleiche Origin).
const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? '';

interface Msg {
  role: 'user' | 'assistant';
  content: string;
}

export default function Chat({ passport, intro, hinweis, vorschlaege = [] }: {
  /** Bereinigter Kundenpassport, geht bei jedem Senden an den Energy Manager. */
  passport?: unknown;
  intro?: string;
  hinweis?: string;
  /** Beispielfragen als Knöpfe, solange noch nichts gefragt wurde. */
  vorschlaege?: string[];
}) {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);

  async function send(frage?: string) {
    const text = (frage ?? input).trim();
    if (!text || busy) return;
    const history: Msg[] = [...messages, { role: 'user', content: text }];
    setMessages([...history, { role: 'assistant', content: '' }]);
    setInput('');
    setBusy(true);
    const update = (fn: (m: Msg) => Msg) =>
      setMessages((all) => [...all.slice(0, -1), fn(all[all.length - 1])]);
    try {
      const res = await fetch(`${API_BASE}/api/chat`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ channel: 'bestellung', passport, messages: history.map(({ role, content }) => ({ role, content })) }),
      });
      if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`);
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        const parsed = parseSse(buffer + decoder.decode(value, { stream: true }));
        buffer = parsed.rest;
        for (const { event, data } of parsed.events) {
          const d = data as { delta?: string; message?: string };
          if (event === 'text') update((m) => ({ ...m, content: m.content + (d.delta ?? '') }));
          if (event === 'error') update((m) => ({ ...m, content: m.content + `\n[Fehler: ${d.message}]` }));
        }
      }
    } catch (e) {
      update((m) => ({ ...m, content: `Das hat nicht geklappt (${(e as Error).message}). Versuch es gleich nochmal.` }));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      {intro ? <p>{intro}</p> : null}
      {hinweis ? <p className="notice">{hinweis}</p> : null}
      <ul className="chat__log" aria-live="polite">
        {messages.map((m, i) => (
          <li key={i} className={`chat__msg chat__msg--${m.role}`}>
            <span className="chat__bubble">{m.content ? <Formatiert text={m.content} /> : '…'}</span>
          </li>
        ))}
      </ul>
      {!messages.length && vorschlaege.length ? (
        <ul className="chat__vorschlaege" aria-label="Beispielfragen">
          {vorschlaege.map((v) => (
            <li key={v}><button type="button" className="chip" disabled={busy} onClick={() => void send(v)}>{v}</button></li>
          ))}
        </ul>
      ) : null}
      <form className="chat__form" onSubmit={(e) => { e.preventDefault(); void send(); }}>
        <input className="input" aria-label="Nachricht" value={input} onChange={(e) => setInput(e.target.value)}
          placeholder="Deine Frage …" />
        <button className="btn" type="submit" disabled={busy}>Senden</button>
      </form>
    </div>
  );
}
