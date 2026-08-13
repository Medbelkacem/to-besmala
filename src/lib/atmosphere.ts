/**
 * Ambient sound for the experience.
 *
 * If `/audio/atmosphere.mp3` exists it is used (drop any file you own there).
 * Otherwise a very quiet synthesised drone is generated in the browser, so the
 * control always works without shipping copyrighted audio.
 */

const FILE = "/audio/atmosphere.mp3";
const FILE_VOLUME = 0.42;
const SYNTH_VOLUME = 0.075;

export interface Atmosphere {
  start: () => Promise<void>;
  stop: () => void;
  dispose: () => void;
  source: "file" | "synth" | "none";
}

function getAudioContextCtor(): typeof AudioContext | undefined {
  if (typeof window === "undefined") return undefined;
  return (
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext
  );
}

async function fileExists(url: string): Promise<boolean> {
  try {
    const res = await fetch(url, { method: "HEAD", cache: "no-store" });
    return res.ok && (res.headers.get("content-type") ?? "").includes("audio");
  } catch {
    return false;
  }
}

/** Slow, warm drone: two low sines, a fifth above, and filtered wind. */
function createSynth(): Atmosphere {
  const Ctor = getAudioContextCtor();
  if (!Ctor) {
    return {
      start: async () => {},
      stop: () => {},
      dispose: () => {},
      source: "none",
    };
  }

  let ctx: AudioContext | null = null;
  let master: GainNode | null = null;
  let nodes: AudioScheduledSourceNode[] = [];

  const build = () => {
    const context = new Ctor();
    const out = context.createGain();
    out.gain.value = 0;
    out.connect(context.destination);

    const lowpass = context.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.value = 620;
    lowpass.Q.value = 0.4;
    lowpass.connect(out);

    const voices: Array<[number, number]> = [
      [110, 0.5],
      [164.81, 0.26],
      [220, 0.12],
      [82.41, 0.34],
    ];

    for (const [freq, level] of voices) {
      const osc = context.createOscillator();
      osc.type = "sine";
      osc.frequency.value = freq;
      osc.detune.value = (Math.random() - 0.5) * 8;
      const g = context.createGain();
      g.gain.value = level;
      osc.connect(g).connect(lowpass);
      osc.start();
      nodes.push(osc);
    }

    // Breathing: a very slow LFO on the master gain.
    const lfo = context.createOscillator();
    lfo.frequency.value = 0.045;
    const lfoGain = context.createGain();
    lfoGain.gain.value = SYNTH_VOLUME * 0.35;
    lfo.connect(lfoGain).connect(out.gain);
    lfo.start();
    nodes.push(lfo);

    // Wind: band-passed noise, barely there.
    const seconds = 4;
    const buffer = context.createBuffer(
      1,
      context.sampleRate * seconds,
      context.sampleRate,
    );
    const data = buffer.getChannelData(0);
    let lastValue = 0;
    for (let i = 0; i < data.length; i += 1) {
      const white = Math.random() * 2 - 1;
      lastValue = (lastValue + 0.02 * white) / 1.02;
      data[i] = lastValue * 3.5;
    }
    const noise = context.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;
    const bp = context.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 760;
    bp.Q.value = 0.6;
    const noiseGain = context.createGain();
    noiseGain.gain.value = 0.16;
    noise.connect(bp).connect(noiseGain).connect(out);
    noise.start();
    nodes.push(noise);

    ctx = context;
    master = out;
  };

  return {
    source: "synth",
    async start() {
      if (!ctx) build();
      if (!ctx || !master) return;
      if (ctx.state === "suspended") await ctx.resume();
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(SYNTH_VOLUME, now + 2.4);
    },
    stop() {
      if (!ctx || !master) return;
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(0.0001, now + 1.4);
    },
    dispose() {
      nodes.forEach((n) => {
        try {
          n.stop();
        } catch {
          /* already stopped */
        }
      });
      nodes = [];
      ctx?.close().catch(() => {});
      ctx = null;
      master = null;
    },
  };
}

function createFilePlayer(el: HTMLAudioElement): Atmosphere {
  let fade: number | undefined;

  const rampTo = (target: number, ms: number) => {
    window.clearInterval(fade);
    const step = 40;
    const from = el.volume;
    const steps = Math.max(1, Math.round(ms / step));
    let i = 0;
    fade = window.setInterval(() => {
      i += 1;
      const v = from + (target - from) * (i / steps);
      el.volume = Math.min(1, Math.max(0, v));
      if (i >= steps) {
        window.clearInterval(fade);
        if (target === 0) el.pause();
      }
    }, step);
  };

  return {
    source: "file",
    async start() {
      el.volume = 0;
      await el.play();
      rampTo(FILE_VOLUME, 2200);
    },
    stop() {
      rampTo(0, 1200);
    },
    dispose() {
      window.clearInterval(fade);
      el.pause();
      el.src = "";
    },
  };
}

/** Resolves the best available atmosphere for this browser. */
export async function createAtmosphere(): Promise<Atmosphere> {
  if (await fileExists(FILE)) {
    const el = new Audio(FILE);
    el.loop = true;
    el.preload = "auto";
    el.crossOrigin = "anonymous";
    return createFilePlayer(el);
  }
  return createSynth();
}
