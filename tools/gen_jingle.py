"""Klangmarke „Erledigt!“ von WGlück – erzeugt rein per Code (numpy + wave, dann ffmpeg).

Tonfolge: drei aufsteigende Töne eines C-Dur-Dreiklangs (freundlich, „geschafft“).

  Ton  Note  Frequenz    Einsatz   Länge
  1    C5    523,25 Hz   0,00 s    0,16 s
  2    E5    659,26 Hz   0,16 s    0,16 s
  3    G5    783,99 Hz   0,32 s    0,68 s (klingt aus)

Gesamtdauer ca. 1,0 s. Klangfarbe: Sinus-Grundton + leise 2. und 3. Harmonische
(weicher, „glockiger“ Klang), 8 ms Einschwingen, exponentielles Ausklingen.
Ausgabe: assets/audio/jingle-erledigt.wav (Zwischenschritt), .mp3 und .ogg

Aufruf: python tools/gen_jingle.py   (benötigt numpy und ffmpeg im PATH)
"""
import pathlib
import subprocess
import wave

import numpy as np

RATE = 44100
ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "audio"
OUT.mkdir(parents=True, exist_ok=True)

NOTES = [  # (Name, Frequenz in Hz, Einsatz in s, Länge in s)
    ("C5", 523.25, 0.00, 0.16),
    ("E5", 659.26, 0.16, 0.16),
    ("G5", 783.99, 0.32, 0.68),
]
TOTAL = 1.0


def tone(freq: float, dur: float, decay: float) -> np.ndarray:
    t = np.arange(int(RATE * dur)) / RATE
    wavef = (np.sin(2 * np.pi * freq * t)
             + 0.30 * np.sin(2 * np.pi * 2 * freq * t)
             + 0.12 * np.sin(2 * np.pi * 3 * freq * t))
    env = np.exp(-t * decay)
    attack = int(RATE * 0.008)
    env[:attack] *= np.linspace(0, 1, attack)
    release = int(RATE * 0.02)
    env[-release:] *= np.linspace(1, 0, release)
    return wavef * env


signal = np.zeros(int(RATE * TOTAL))
for i, (_, f, start, dur) in enumerate(NOTES):
    last = i == len(NOTES) - 1
    # kurze Töne klingen leicht in den nächsten hinein (+0,06 s), der letzte klingt aus
    seg = tone(f, dur + (0 if last else 0.06), decay=4.5 if last else 9)
    s = int(RATE * start)
    signal[s:s + len(seg)] += seg[: len(signal) - s]

signal = signal / np.max(np.abs(signal)) * 0.7  # ca. -3 dBFS, kein Übersteuern
pcm = (signal * 32767).astype(np.int16)

wav_path = OUT / "jingle-erledigt.wav"
with wave.open(str(wav_path), "wb") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(RATE)
    w.writeframes(pcm.tobytes())

meta = ["-metadata", "title=WGlück – Erledigt! (Klangmarke)",
        "-metadata", "artist=WGlück GmbH (fiktiv) – erzeugt mit tools/gen_jingle.py"]
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(wav_path), *meta,
                "-codec:a", "libmp3lame", "-b:a", "128k", str(OUT / "jingle-erledigt.mp3")], check=True)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(wav_path), *meta,
                "-codec:a", "libvorbis", "-q:a", "5", str(OUT / "jingle-erledigt.ogg")], check=True)
wav_path.unlink()  # nur mp3 + ogg werden ausgeliefert
print("Klangmarke erzeugt:", ", ".join(n for n, *_ in NOTES), f"– {TOTAL:.1f} s")
