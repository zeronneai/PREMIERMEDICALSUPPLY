import numpy as np, wave, sys
SR = 44100
D = [140,135,155,150,150,140,130,135,160,130,135,130,140,140]
OV = 14
starts = [0]
for i in range(1, len(D)): starts.append(starts[-1] + D[i-1] - OV)
TOTAL = starts[-1] + D[-1] + 20
T = TOTAL / 30 + 0.5
N = int(SR * T)
t = np.arange(N) / SR
out = np.zeros((N, 2))
rng = np.random.default_rng(3)

def note(f): return 440 * 2 ** ((f - 69) / 12)
def add(sig, start, pan=0.0, gain=1.0):
    i = int(start * SR); j = min(N, i + len(sig))
    if i >= N: return
    s = sig[: j - i] * gain
    out[i:j, 0] += s * (1 - pan) ** 0.5 if pan > 0 else s
    out[i:j, 1] += s * (1 + pan) ** 0.5 if pan < 0 else s

BPM = 96; beat = 60 / BPM; bar = beat * 4
# chord progression (midi), 2 bars each: Am  F  C  G
prog = [[57, 60, 64, 69], [53, 57, 60, 65], [48, 55, 60, 64], [55, 59, 62, 67]]
roots = [45, 41, 48, 43]

# --- pad ---
pos = 0.0; k = 0
while pos < T:
    ch = prog[k % 4]; L = bar * 2
    n = int(L * SR) + int(1.5 * SR); tt = np.arange(n) / SR
    env = np.minimum(1, tt / 1.2) * np.where(tt > L, np.exp(-(tt - L) / 0.6), 1)
    sig = np.zeros(n)
    for m in ch:
        for det in (-0.12, 0.12):
            f0 = note(m + det)
            for h, a in ((1, 1), (2, 0.35), (3, 0.12), (4, 0.05)):
                sig += a * np.sin(2 * np.pi * f0 * h * tt + rng.random() * 6)
    sig *= env * 0.018 * (1 + 0.15 * np.sin(2 * np.pi * 0.2 * tt))
    add(sig, pos)
    pos += L; k += 1

# --- pluck arpeggio + sub pulse (start after intro) ---
intro_end = starts[1] / 30
outro_start = starts[-1] / 30
step = beat / 2
i = 0
p = intro_end - 0.2
while p < outro_start + 1.0:
    k = int(p // (bar * 2)) % 4
    ch = prog[k]
    m = ch[[0, 2, 1, 3, 2, 1, 3, 2][i % 8]] + 12
    n = int(0.9 * SR); tt = np.arange(n) / SR
    f0 = note(m)
    sig = (np.sin(2 * np.pi * f0 * tt) + 0.3 * np.sin(2 * np.pi * 2 * f0 * tt) * np.exp(-tt * 9)) * np.exp(-tt * 5.5)
    add(sig * 0.05, p, pan=0.35 if i % 2 else -0.35)
    if i % 2 == 0:
        fb = note(roots[k] - 12)
        nb = int(0.5 * SR); tb = np.arange(nb) / SR
        sb = np.sin(2 * np.pi * fb * tb) * np.exp(-tb * 4) * np.minimum(1, tb / 0.01)
        add(sb * 0.09, p)
    i += 1; p += step

# --- soft hat ticks in the middle section ---
p = intro_end; i = 0
while p < outro_start:
    n = int(0.06 * SR); nz = rng.standard_normal(n); nz = np.diff(np.concatenate([[0], nz]))
    add(nz * np.exp(-np.arange(n) / SR * 70) * (0.012 if i % 2 else 0.02), p + beat / 2, pan=0.2)
    p += beat; i += 1

# --- heartbeats (intro and outro) ---
def thump(gain):
    n = int(0.35 * SR); tt = np.arange(n) / SR
    f = 70 * np.exp(-tt * 6) + 38
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-tt * 11) * gain
for base in (0, starts[-1]):
    for b in (34, 64, 94, 124):
        add(thump(0.5), (base + b) / 30)
        add(thump(0.32), (base + b + 9) / 30)

# --- whooshes into each scene ---
def whoosh(L=0.7):
    n = int(L * SR); tt = np.arange(n) / SR
    nz = rng.standard_normal(n)
    # simple moving-average lowpass with rising cutoff
    out_ = np.zeros(n); acc = 0.0
    for idx in range(n):
        a = 0.02 + 0.25 * (tt[idx] / L) ** 2
        acc += a * (nz[idx] - acc); out_[idx] = acc
    env = (tt / L) ** 2.2 * np.exp(-np.maximum(0, tt - L * 0.85) * 30)
    return out_ * env
w = whoosh()
for s in starts[1:]:
    add(w * 0.16, s / 30 + 0.25 - 0.7)

# --- reverb ---
ir_n = int(2.2 * SR); irt = np.arange(ir_n) / SR
for ch in (0, 1):
    ir = rng.standard_normal(ir_n) * np.exp(-irt * 3.2); ir[0] = 0
    wet = np.fft.irfft(np.fft.rfft(out[:, ch], N + ir_n) * np.fft.rfft(ir, N + ir_n))[:N]
    out[:, ch] = out[:, ch] + wet * 0.012
# master
out[: int(0.3 * SR)] *= np.linspace(0, 1, int(0.3 * SR))[:, None]
fade = int(2.0 * SR); out[-fade:] *= np.linspace(1, 0, fade)[:, None]
out = np.tanh(out * 1.4)
out /= np.max(np.abs(out)) / 0.89
data = (out * 32767).astype(np.int16)
with wave.open(sys.argv[1], "wb") as f:
    f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes(data.tobytes())
print("frames", TOTAL, "sec", T)
