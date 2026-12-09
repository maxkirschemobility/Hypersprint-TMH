'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { konfigLink, type Ergebnis, type KonfigZustand } from '../../lib/konfigurator';
import { SEITE_VERHAELTNIS, pdfAusBildern, seitenSchnitte, type PdfBild } from '../../lib/pdf';
import { GRENZEN, LEERES_PDF_FORMULAR, pdfDateiname, pruefePdf, type PdfFeld, type PdfFormular } from '../../lib/pdf-angebot';
import Dialog from '../ui/Dialog';
import { Druckblatt, type DruckEmpfaenger } from './Druckblatt';
import './installateur-finden.css';

type Stand = { art: 'offen' } | { art: 'erstellt'; fuer: DruckEmpfaenger; datum: Date } | { art: 'fehler'; meldung: string };

const FEHLER = 'Das PDF konnte gerade nicht erstellt werden. Bitte versuch es gleich noch einmal.';

/** JPEG-Seiten aus dem gerenderten Druckblatt (html2canvas-pro, wird erst hier nachgeladen). */
async function seitenAus(el: HTMLElement): Promise<PdfBild[]> {
  const { default: html2canvas } = await import('html2canvas-pro');
  await document.fonts?.ready;
  const canvas = await html2canvas(el, { scale: 2, backgroundColor: '#ffffff', logging: false });
  const seite = Math.round(canvas.width / SEITE_VERHAELTNIS);
  return Promise.all(seitenSchnitte(canvas.height, seite).map(async ([von, bis]) => {
    const teil = document.createElement('canvas');
    teil.width = canvas.width;
    teil.height = bis - von;
    teil.getContext('2d')?.drawImage(canvas, 0, von, canvas.width, bis - von, 0, 0, canvas.width, bis - von);
    const blob = await new Promise<Blob | null>((ok) => teil.toBlob(ok, 'image/jpeg', 0.9));
    if (!blob) throw new Error('JPEG fehlt');
    return { jpeg: new Uint8Array(await blob.arrayBuffer()), breitePx: teil.width, hoehePx: teil.height };
  }));
}

function herunterladen(pdf: Uint8Array, name: string) {
  const url = URL.createObjectURL(new Blob([pdf.slice().buffer], { type: 'application/pdf' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

/**
 * Dialog „Angebot als PDF speichern“ (nur Endkunden-Variante, Feedback 20261204T102401-abda9b): erst Vorname, Nachname und
 * E-Mail, dann lädt der Browser die Kundenversion des Druckblatts als PDF herunter, mit Name und E-Mail im Kopf.
 * Erzeugt wird es im Browser (html2canvas-pro + lib/pdf.ts); im Prototyp wird nichts gesendet oder gespeichert.
 */
export default function PdfSpeichern({ z, e, offen, onSchliessen, start = LEERES_PDF_FORMULAR, versuchtStart = false }: {
  z: KonfigZustand; e: Ergebnis; offen: boolean; onSchliessen: () => void;
  /** Für Render-Tests. */
  start?: PdfFormular; versuchtStart?: boolean;
}) {
  const [f, setF] = useState<PdfFormular>(start);
  const [versucht, setVersucht] = useState(versuchtStart);
  const [stand, setStand] = useState<Stand>({ art: 'offen' });
  const fehler = versucht ? pruefePdf(f) : {};
  // Der Elternteil reicht bei jedem Rendern eine neue Funktion: nicht als Effekt-Abhängigkeit, sonst bricht der Export ab.
  const schliessen = useRef(onSchliessen);
  schliessen.current = onSchliessen;

  useEffect(() => {
    if (stand.art !== 'erstellt') return;
    let aktiv = true;
    const el = document.querySelector<HTMLElement>('.kf-druckblatt.db-pdf');
    (async () => {
      if (!el) throw new Error('Druckblatt fehlt');
      const pdf = pdfAusBildern(await seitenAus(el));
      if (!aktiv) return;
      herunterladen(pdf, pdfDateiname(stand.datum));
      setStand({ art: 'offen' });
      setVersucht(false);
      schliessen.current();
    })().catch(() => { if (aktiv) setStand({ art: 'fehler', meldung: FEHLER }); });
    return () => { aktiv = false; };
  }, [stand]);

  function absenden(ev: FormEvent) {
    ev.preventDefault();
    setVersucht(true);
    const offen = Object.keys(pruefePdf(f));
    if (offen.length) { document.getElementById(`pdf-${offen[0]}`)?.focus(); return; }
    setStand({ art: 'erstellt', fuer: { name: `${f.vorname.trim()} ${f.nachname.trim()}`, email: f.email.trim() }, datum: new Date() });
  }

  const feld = (name: PdfFeld, label: string, extra: Record<string, unknown>) => (
    <div className="if-zeile">
      <label htmlFor={`pdf-${name}`}>{label}</label>
      <input id={`pdf-${name}`} className="input if-input" value={f[name]} aria-invalid={fehler[name] ? true : undefined}
        aria-describedby={fehler[name] ? `pdf-${name}-fehler` : undefined} maxLength={GRENZEN[name] + 20} required
        onChange={(ev) => setF((alt) => ({ ...alt, [name]: ev.target.value }))} {...extra} />
      {fehler[name] ? <p className="if-fehler" id={`pdf-${name}-fehler`}>{fehler[name]}</p> : null}
    </div>
  );

  const erstellt = stand.art === 'erstellt';
  return (
    <Dialog offen={offen} onSchliessen={onSchliessen} titel="Angebot als PDF speichern" className="if-dialog">
      <form className="if" noValidate onSubmit={absenden}>
        <p>Trag deinen Namen und deine E-Mail-Adresse ein. Dann lädst du dein Angebot mit allen Angaben aus deinem Home-Check als PDF herunter.</p>
        {feld('vorname', 'Vorname', { autoComplete: 'given-name' })}
        {feld('nachname', 'Nachname', { autoComplete: 'family-name' })}
        {feld('email', 'E-Mail', { type: 'email', inputMode: 'email', autoComplete: 'email' })}
        <p className="ux-helper">Prototyp: Deine Angaben werden nicht gesendet oder gespeichert.</p>
        {stand.art === 'fehler' ? <p className="if-meldung" role="alert">{stand.meldung}</p> : null}
        <div className="if-aktionen">
          <button type="submit" className="btn" disabled={erstellt}>{erstellt ? 'PDF wird erstellt …' : 'PDF herunterladen'}</button>
          <button type="button" className="cancel" onClick={onSchliessen}>Abbrechen</button>
        </div>
      </form>
      {erstellt ? createPortal(
        <Druckblatt z={z} e={e} link={konfigLink(z, window.location.origin, 'kunde')} datum={stand.datum} fuer={stand.fuer} pdf />,
        document.body,
      ) : null}
    </Dialog>
  );
}
