'use client';

import { useState, type InputHTMLAttributes } from 'react';
import { AUSSTATTUNG, KUNDE_BEISPIEL } from '../../content/partner/onboarding';
import type { KonfigZustand } from '../../lib/konfigurator';
import { pruefeEigenenKunde, type EigenerKunde, type EigenerKundeEingabe, type EigenerKundeFeld } from '../../lib/eigener-kunde';
import Chips from './Chips';
import { KundeKompatibilitaetsCheck } from './KundeKompatibilitaetsCheck';
import { Seitenkopf } from './Seitenkopf';
import './kunde-einbringen.css';

/** Stammdaten des eigenen Kunden, nach dem Absenden direkt der Kompatibilitäts-Check für ihn (überspringbar). */
export function KundeEinbringen({ anlegen, hinweis, zuLeads, kundentermin, checkSpeichern, start }: {
  /** Legt den Kunden an und liefert seine ID (für den gespeicherten Kompatibilitäts-Check). */
  anlegen: (k: EigenerKunde) => string | void; hinweis: (t: string) => void; zuLeads: () => void;
  /** Öffnet den Kundentermin (Zeitraffer) vom Ergebnis des Checks. */
  kundentermin?: () => void;
  /** Speichert den Check am angelegten Kunden. */
  checkSpeichern?: (id: string, z: KonfigZustand) => void;
  /** Schon angelegter Kunde für Render-Tests: zeigt gleich den Kompatibilitäts-Check. */
  start?: EigenerKunde;
}) {
  const [tags, setTags] = useState<string[]>([...KUNDE_BEISPIEL.tags]);
  const [angelegt, setAngelegt] = useState<{ kunde: EigenerKunde; id?: string } | null>(start ? { kunde: start } : null);
  const [fehler, setFehler] = useState<Partial<Record<EigenerKundeFeld, string>>>({});
  if (angelegt) {
    const { kunde, id } = angelegt;
    return <KundeKompatibilitaetsCheck kunde={kunde} zuLeads={zuLeads} kundentermin={kundentermin}
      beiAenderung={id && checkSpeichern ? (z) => checkSpeichern(id, z) : undefined} />;
  }
  const feld = (name: EigenerKundeFeld, label: string, props: InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label className="pa-field">
      <span>{label}</span>
      <input id={`pa-k-${name}`} name={name} {...props}
        aria-invalid={fehler[name] ? true : undefined} aria-describedby={fehler[name] ? `pa-k-${name}-fehler` : undefined} />
      {fehler[name] ? <em id={`pa-k-${name}-fehler`} className="pa-feldfehler" role="alert">{fehler[name]}</em> : null}
    </label>
  );
  return (
    <form
      className="pa-screen"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const wert = (n: EigenerKundeFeld) => String(f.get(n) ?? '');
        const eingabe: EigenerKundeEingabe = { name: wert('name'), strasse: wert('strasse'), plz: wert('plz'), ort: wert('ort'), telefon: wert('telefon'), email: wert('email') };
        const p = pruefeEigenenKunde(eingabe, tags);
        setFehler(p.fehler);
        if (!p.kunde) { hinweis('Bitte prüf die markierten Felder.'); return; }
        if (!f.get('einverstanden')) { hinweis('Bitte bestätige, dass der Kunde einverstanden ist.'); return; }
        const k = p.kunde;
        const id = anlegen(k);
        setAngelegt({ kunde: k, id: id || undefined });
        window.scrollTo?.({ top: 0 });
      }}
    >
      <Seitenkopf screen="kunde" titel="Kunden einbringen">
        Du hast Bestandskunden mit PV oder E-Auto? Leg sie hier an, danach machst du direkt den Kompatibilitäts-Check für ihre Anlage. Du machst das Angebot für Hardware und Installation, eyond kümmert sich um den Tarif.
      </Seitenkopf>
      <div className="pa-card">
        {feld('name', 'Name', { required: true, autoComplete: 'name', placeholder: KUNDE_BEISPIEL.name, defaultValue: KUNDE_BEISPIEL.name })}
        {feld('strasse', 'Straße und Hausnummer', { required: true, autoComplete: 'street-address', placeholder: KUNDE_BEISPIEL.strasse, defaultValue: KUNDE_BEISPIEL.strasse })}
        <div className="pa-k-plzort">
          {feld('plz', 'PLZ', { required: true, inputMode: 'numeric', maxLength: 5, pattern: '\\d{5}', autoComplete: 'postal-code', placeholder: KUNDE_BEISPIEL.plz, defaultValue: KUNDE_BEISPIEL.plz })}
          {feld('ort', 'Ort', { required: true, autoComplete: 'address-level2', placeholder: KUNDE_BEISPIEL.ort, defaultValue: KUNDE_BEISPIEL.ort })}
        </div>
        {feld('telefon', 'Telefon (optional)', { type: 'tel', autoComplete: 'tel', placeholder: KUNDE_BEISPIEL.telefon })}
        {feld('email', 'E-Mail (optional)', { type: 'email', autoComplete: 'email', placeholder: KUNDE_BEISPIEL.email })}
        <span className="pa-label">Was ist schon da?</span>
        <Chips optionen={AUSSTATTUNG} start={KUNDE_BEISPIEL.tags} onChange={setTags} />
        <label className="pa-check"><input id="pa-k-ok" name="einverstanden" type="checkbox" defaultChecked /> Kunde ist einverstanden, dass eyond sich meldet</label>
      </div>
      <button type="submit" className="btn pa-btn">Weiter zum Kompatibilitäts-Check</button>
    </form>
  );
}
