from app.supportkontakt import Kontaktanfragen


def test_liste_liefert_keine_kontaktdaten_aus():
    speicher = Kontaktanfragen()
    speicher.anlegen({"name": "Jana", "anschrift": "Musterweg 3", "handy": "+49 171 2345678", "email": "jana@example.de", "beschreibung": "Wallbox lädt nicht"})
    (eintrag,) = speicher.liste()
    assert eintrag["name"] == "Jana" and eintrag["beschreibung"] == "Wallbox lädt nicht"
    assert not {"anschrift", "handy", "email"} & set(eintrag)
