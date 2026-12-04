# Klangmarke „Erledigt!“ – Tonfolge

Erzeugt mit [`tools/gen_jingle.py`](../tools/gen_jingle.py) (Python, numpy, wave; Kodierung mit
ffmpeg). Dateien: `assets/audio/jingle-erledigt.mp3` (128 kbit/s) und `.ogg` (Vorbis q5).

| Ton | Note | Frequenz | Einsatz | Länge | Ausklang |
|---|---|---|---|---|---|
| 1 | C5 | 523,25 Hz | 0,00 s | 0,16 s (+ 0,06 s Überlappung) | schnell (Abklingrate 9/s) |
| 2 | E5 | 659,26 Hz | 0,16 s | 0,16 s (+ 0,06 s Überlappung) | schnell (Abklingrate 9/s) |
| 3 | G5 | 783,99 Hz | 0,32 s | 0,68 s | langsam (Abklingrate 4,5/s) |

- **Gesamtdauer:** ca. 1,0 s (Datei 1,04 s inkl. Encoder-Puffer)
- **Harmonik:** aufsteigender C-Dur-Dreiklang (Grundton – große Terz – Quinte) → positiv, „geschafft“
- **Klangfarbe:** Sinus-Grundton + 2. Harmonische (30 %) + 3. Harmonische (12 %) → weich, glockenartig
- **Hüllkurve:** 8 ms Einschwingen, exponentielles Abklingen, 20 ms Ausblenden am Ende jedes Tons
- **Pegel:** normalisiert auf 70 % Vollaussteuerung (ca. −3 dBFS), Mono, 44,1 kHz, 16 bit

## Bedeutung (Markenaussage)

Die drei aufsteigenden Töne stehen für den Moment, in dem eine WG-Aufgabe erledigt ist. Dur und
aufsteigende Linie wirken freundlich und motivierend; die kurze Dauer und die weiche Klangfarbe
sorgen dafür, dass der Ton auch bei häufigem Abhaken nicht stört.

## Barrierefreiheit

Die Klangmarke wird auf der Website nie automatisch abgespielt. Sie startet nur nach Klick auf
einen beschrifteten Button („Klangmarke ‚Erledigt!‘ abspielen“); zusätzlich gibt es ein
`<audio>`-Element mit Browser-Steuerung und eine Textbeschreibung.
