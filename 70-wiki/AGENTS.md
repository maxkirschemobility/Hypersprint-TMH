# 70-wiki – aufbereitetes Wissen

Übertrag des LLM-Wikis aus Vorbereitung (Okt–Nov 2026) und Sprint (30.11.–04.12.2026). Das Rohmaterial dazu liegt unverändert in `00-inbox/`, die Seiten hier fassen es zusammen und verknüpfen es.

- Einstieg: [[wiki-index]] (Katalog), [[wiki-overview]] (Gesamtsicht), [[wiki-glossar]] (Begriffe und Verhörer), [[wiki-log]] (Änderungsprotokoll, append-only).
- Ordner: `sources/` (eine Zusammenfassung je Quelle), `entities/` (Organisationen, Systeme, `participants/` Personen), `concepts/` (Themen, Regulierung, Methoden), `workshop/` (Hypothesen, offene Fragen, Stakeholder, Agenda), `syntheses/` (Antworten auf Fragen), `research/` (Web-Recherche 01–11, Einstieg [[research-index]]).
- Frontmatter: `type: wiki`, `kind`, `id` = Dateiname, `owner`, `title`, `updated`, `sources` (Links `[[id]]` auf `00-inbox/`).
- Dateinamen bleiben die des Wikis (Kebab-Case, `[[basename]]`-Links). Ausnahme von Regel 7, damit Links stabil bleiben. Umbenannt wegen Namenskollisionen: `index`, `overview`, `glossar`, `log` heißen hier `wiki-…`, `README` und `plan` aus `research/` heißen `research-index` und `research-plan` (Originalname steht in `wiki-name`).
- Belege: Aussagen verweisen auf die Quelle, z. B. `([[26-12-04-abschlusspraesentation]])`. Unsicheres steht mit „(unbestätigt)“. Widersprüche werden mit beiden Quellen benannt, nicht überschrieben. Nichts erfinden: Unbekanntes kommt nach [[open-questions]].
- Transkripte enthalten Aussagen einzelner Personen. Sie werden Sprechern zugeordnet und nicht zur TMHE-Position verallgemeinert.
- Neue Seite: auch in [[wiki-index]] eintragen und in [[wiki-log]] protokollieren (`## [YYYY-MM-DD] ingest | Titel`).
- Das ist Wissen, keine Entscheidung. Entschiedener Stand steht in `30-ledger/`, und `30-ledger/` ändert sich nur über eine Entscheidung. Hypothesen und Erkenntnisse hier sind Vorschläge.
- Commit-Präfix `factory:` (Struktur) bzw. `inbox:` (Rohmaterial).
