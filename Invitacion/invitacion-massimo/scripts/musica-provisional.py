"""Pista provisional original: vals de circo tipo caja musical (composición propia).

Genera un loop sin cortes de 32 compases en 3/4 a 132 BPM y lo guarda en WAV.
"""
import sys
import numpy as np
from scipy.signal import fftconvolve

SR = 44100
BPM = 132
BEAT = 60 / BPM
rng = np.random.default_rng(7)


def hz(nota):
    nombres = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}
    base = nombres[nota[0]]
    resto = nota[1:]
    alter = 0
    while resto and resto[0] in '#b':
        alter += 1 if resto[0] == '#' else -1
        resto = resto[1:]
    midi = 12 * (int(resto) + 1) + base + alter
    return 440.0 * 2 ** ((midi - 69) / 12)


def tiempo(dur):
    return np.arange(int(SR * dur)) / SR


def caja_musical(f, vel, dur=1.7):
    t = tiempo(dur)
    ataque = 1 - np.exp(-t * 420)
    s = (
        np.sin(2 * np.pi * f * t) * np.exp(-t * 3.0)
        + 0.30 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 4.5)
        + 0.10 * np.sin(2 * np.pi * 3 * f * t) * np.exp(-t * 7)
        + 0.05 * np.sin(2 * np.pi * 4.18 * f * t) * np.exp(-t * 11)
    )
    return vel * ataque * s


def campanita(f, vel, dur=1.4):
    t = tiempo(dur)
    ataque = 1 - np.exp(-t * 600)
    s = np.sin(2 * np.pi * f * t) * np.exp(-t * 3.6) + 0.35 * np.sin(2 * np.pi * 2.76 * f * t) * np.exp(-t * 8)
    return vel * ataque * s


def bajo(f, vel, dur=0.5):
    t = tiempo(dur)
    env = (1 - np.exp(-t * 160)) * np.exp(-t * 5.5)
    s = np.sin(2 * np.pi * f * t) + 0.28 * np.sin(2 * np.pi * 2 * f * t) + 0.08 * np.sin(2 * np.pi * 3 * f * t)
    return vel * env * np.tanh(1.4 * s) / np.tanh(1.4)


def acorde(fs, vel, dur=0.32):
    t = tiempo(dur)
    env = (1 - np.exp(-t * 300)) * np.exp(-t * 11)
    s = np.zeros_like(t)
    for f in fs:
        s += np.sin(2 * np.pi * f * t) + 0.18 * np.sin(2 * np.pi * 3 * f * t) + 0.06 * np.sin(2 * np.pi * 5 * f * t)
    return vel * env * s / len(fs)


def bombo(vel):
    t = tiempo(0.18)
    f = 48 + 70 * np.exp(-t * 30)
    fase = 2 * np.pi * np.cumsum(f) / SR
    return vel * np.sin(fase) * np.exp(-t * 22)


def maraca(vel):
    t = tiempo(0.06)
    ruido = rng.standard_normal(len(t))
    ruido = np.diff(ruido, prepend=0)
    return vel * ruido * np.exp(-t * 70) * 0.25


ACORDES = {
    'C': ['C3', ['E4', 'G4', 'C5']],
    'F': ['F2', ['F4', 'A4', 'C5']],
    'G': ['G2', ['D4', 'G4', 'B4']],
    'G7': ['G2', ['D4', 'F4', 'B4']],
    'Am': ['A2', ['E4', 'A4', 'C5']],
    'Dm': ['D3', ['D4', 'F4', 'A4']],
}

ARMONIA = ['C', 'C', 'F', 'C', 'G', 'G7', 'C', 'C', 'F', 'F', 'C', 'Am', 'Dm', 'G', 'C', 'C']

# Melodía original (nota, tiempos). None = silencio.
MELODIA = [
    [('G4', 1), ('C5', 1), ('E5', 1)],
    [('G5', 2), ('E5', 1)],
    [('F5', 1), ('A5', 1), ('C6', 1)],
    [('G5', 2), ('E5', 1)],
    [('F5', 1), ('E5', 1), ('D5', 1)],
    [('B4', 1), ('D5', 1), ('F5', 1)],
    [('E5', 1), ('D5', 1), ('C5', 1)],
    [('G5', 2), (None, 1)],
    [('A5', 1), ('G5', 1), ('F5', 1)],
    [('C6', 2), ('A5', 1)],
    [('G5', 1), ('E5', 1), ('C5', 1)],
    [('E5', 2), ('A4', 1)],
    [('F5', 1), ('E5', 1), ('D5', 1)],
    [('B4', 1), ('D5', 1), ('G5', 1)],
    [('E5', 1), ('G5', 1), ('E5', 1)],
    [('C5', 2), (None, 1)],
]

TERCERA_ABAJO = {
    'C6': 'A5', 'A5': 'F5', 'G5': 'E5', 'F5': 'D5', 'E5': 'C5', 'D5': 'B4',
    'C5': 'A4', 'B4': 'G4', 'A4': 'F4', 'G4': 'E4',
}


def componer():
    compases = 32
    largo = int(SR * BEAT * 3 * compases)
    cola = int(SR * 2.2)
    izq = np.zeros(largo + cola)
    der = np.zeros(largo + cola)

    def poner(senal, inicio_s, pan=0.0):
        i = int(inicio_s * SR)
        n = min(len(senal), len(izq) - i)
        g_izq = np.cos((pan + 1) * np.pi / 4)
        g_der = np.sin((pan + 1) * np.pi / 4)
        izq[i:i + n] += senal[:n] * g_izq
        der[i:i + n] += senal[:n] * g_der

    for c in range(compases):
        inicio = c * 3 * BEAT
        nombre = ARMONIA[c % 16]
        raiz, triada = ACORDES[nombre]
        segunda_vuelta = c >= 16
        # Acompañamiento "um-pa-pa"
        poner(bajo(hz(raiz), 0.32), inicio, -0.1)
        poner(acorde([hz(n) for n in triada], 0.22), inicio + BEAT, -0.35)
        poner(acorde([hz(n) for n in triada], 0.19), inicio + 2 * BEAT, -0.35)
        poner(bombo(0.13), inicio, 0)
        poner(maraca(0.5), inicio + BEAT, 0.3)
        poner(maraca(0.42), inicio + 2 * BEAT, 0.3)
        if segunda_vuelta:
            poner(maraca(0.3), inicio + 2.5 * BEAT, 0.35)
        # Melodía
        t = inicio
        for nota, dur in MELODIA[c % 16]:
            if nota:
                vel = 0.38 if dur == 1 else 0.42
                poner(caja_musical(hz(nota), vel), t, 0.05)
                if segunda_vuelta and nota in TERCERA_ABAJO:
                    poner(caja_musical(hz(TERCERA_ABAJO[nota]), vel * 0.55), t + 0.004, -0.15)
            t += dur * BEAT
        # Destellos de campanita en la segunda vuelta
        if segunda_vuelta and c % 2 == 0:
            arpegio = [hz(n) * 2 for n in triada]
            for k, f in enumerate(arpegio):
                poner(campanita(f, 0.07), inicio + 2 * BEAT + k * BEAT / 3, 0.55)

    # Reverberación suave
    t_ir = tiempo(1.6)
    ir_izq = rng.standard_normal(len(t_ir)) * np.exp(-t_ir / 0.32)
    ir_der = rng.standard_normal(len(t_ir)) * np.exp(-t_ir / 0.32)
    ir_izq /= np.sqrt(np.sum(ir_izq ** 2))
    ir_der /= np.sqrt(np.sum(ir_der ** 2))
    hum_izq = fftconvolve(izq, ir_izq)[: len(izq)]
    hum_der = fftconvolve(der, ir_der)[: len(der)]
    izq = izq + 0.22 * hum_izq
    der = der + 0.22 * hum_der

    # Loop sin cortes: la cola final se suma al comienzo.
    estereo = np.stack([izq, der], axis=1)
    loop = estereo[:largo].copy()
    loop[: len(estereo) - largo] += estereo[largo:]

    # Masterización suave
    loop = np.tanh(loop * 1.15)
    pico = np.max(np.abs(loop))
    loop = loop / pico * 0.86
    return loop


if __name__ == '__main__':
    from scipy.io import wavfile

    salida = sys.argv[1] if len(sys.argv) > 1 else 'pista.wav'
    audio = componer()
    wavfile.write(salida, SR, (audio * 32767).astype(np.int16))
    print(f'{salida}: {len(audio) / SR:.1f} s')
