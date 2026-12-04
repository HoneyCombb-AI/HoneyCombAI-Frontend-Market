"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { PART_NO, PIECE_PRICE } from "./quote-data";

const BEAT_MS = 3000;

const BEATS = [
  {
    label: "RFQ arrives",
    caption: "A drawing package lands by email or WhatsApp.",
  },
  {
    label: "Drawing scanned",
    caption: "Mini Honeycomb reads the sheet.",
  },
  {
    label: "Feasibility",
    caption: "The shop can make this job.",
  },
  {
    label: "Routing",
    caption: "Turn, hob, heat treat, then grind.",
  },
  {
    label: "Cycle time",
    caption: "Each operation gets a time.",
  },
  {
    label: "Extracted",
    caption: "Material, heat treatment, and tolerances come off the drawing.",
  },
  {
    label: "Quoted",
    caption: "Priced with the shop’s own rules.",
  },
  {
    label: "Approved",
    caption: "The engineer reviews, approves, and moves on.",
  },
] as const;

const rise = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
};

export function QuoteWalkthrough() {
  const [beat, setBeat] = useState(0);
  const [paused, setPaused] = useState(false);
  const [approved, setApproved] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduceMotion(media.matches);
    apply();
    media.addEventListener("change", apply);
    const forced = Number(new URLSearchParams(window.location.search).get("scene"));
    if (Number.isInteger(forced) && forced >= 0 && forced < BEATS.length) {
      setBeat(forced);
      setPaused(true);
    }
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = window.setTimeout(() => {
      setBeat((current) => (current + 1) % BEATS.length);
    }, BEAT_MS);
    return () => window.clearTimeout(timer);
  }, [beat, paused, reduceMotion]);

  useEffect(() => {
    if (beat !== 7) {
      setApproved(false);
      return;
    }
    const timer = window.setTimeout(() => setApproved(true), reduceMotion ? 0 : 1400);
    return () => window.clearTimeout(timer);
  }, [beat, reduceMotion]);

  const step = BEATS[beat];

  return (
    <MotionConfig reducedMotion="user">
      <section className="mx-auto min-w-0 max-w-6xl px-5 pb-20 sm:px-8 lg:pb-28" aria-labelledby="meet-honeycomb">
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] items-start gap-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-12">
          <div className="min-w-0">
            <h2
              id="meet-honeycomb"
              className="text-balance text-[2rem] font-semibold leading-[1.05] tracking-[-0.035em] text-[#17140f] sm:text-[2.4rem]"
            >
              Meet Honeycomb, your quoting teammate
            </h2>
            <ol className="mt-6 hidden flex-col gap-1 lg:flex">
              {BEATS.map((item, index) => {
                const active = index === beat;
                return (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => {
                        setBeat(index);
                        setPaused(false);
                      }}
                      className={`w-full rounded-xl px-3 py-2 text-left transition-colors ${
                        active ? "bg-white shadow-[0_8px_24px_-18px_rgba(23,20,15,0.8)]" : "hover:bg-white/70"
                      }`}
                      aria-current={active ? "step" : undefined}
                    >
                      <span className={`block text-[15px] font-semibold ${active ? "text-[#17140f]" : "text-[#5c5348]"}`}>
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-[13px] leading-snug text-[#5c5348]">{item.caption}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <div className="mt-5 flex min-w-0 max-w-full gap-2 overflow-x-auto pb-1 lg:hidden">
              {BEATS.map((item, index) => {
                const active = index === beat;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      setBeat(index);
                      setPaused(false);
                    }}
                    className={`shrink-0 rounded-full px-3 py-1.5 text-[13px] font-semibold ${
                      active ? "bg-[#17140f] text-[#f7f5f1]" : "bg-white text-[#5c5348]"
                    }`}
                    aria-current={active ? "step" : undefined}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-[14px] leading-relaxed text-[#5c5348] lg:hidden">{step.caption}</p>
          </div>

          <div data-walkthrough className="min-w-0 overflow-hidden rounded-2xl border border-[#e4ddd2] bg-white shadow-[0_22px_50px_-28px_rgba(23,20,15,0.55)]">
            <div className="flex items-center gap-3 border-b border-[#efeae3] px-4 py-3">
              <Estimator approved={approved} attentive={beat === 0 || beat === 7} />
              <button
                type="button"
                onClick={() => setPaused((value) => !value)}
                className="ml-auto rounded-full border border-[#e4ddd2] px-2.5 py-1 text-[12px] font-semibold text-[#3d362e]"
              >
                {paused ? "Play" : "Pause"}
              </button>
            </div>

            <div className="relative grid min-h-[320px] bg-[#fbfaf7] sm:min-h-[360px] sm:grid-cols-[minmax(0,1fr)_148px]">
              <div className="relative min-w-0">
                <MiniHoneycomb beat={beat} />
                <AnimatePresence mode="wait">
                  <motion.div
                    key={beat}
                    className="absolute inset-0 p-4 pl-[4.5rem] sm:p-5 sm:pl-20"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Beat beat={beat} approved={approved} />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="hidden items-end justify-center border-l border-[#efeae3] px-3 pb-4 sm:flex">
                <EngineerFigure approved={approved} receiving={beat === 0} />
              </div>
            </div>

            <div className="flex items-center gap-3 border-t border-[#efeae3] px-4 py-3">
              <p className="min-w-0 text-[13px] leading-snug text-[#3d362e]">
                <span className="font-semibold text-[#17140f]">
                  {beat + 1} / {BEATS.length} {step.label}
                </span>
                <span className="hidden sm:inline"> — {step.caption}</span>
              </p>
              <div className="ml-auto h-1 w-24 shrink-0 overflow-hidden rounded-full bg-[#efeae3]" aria-hidden>
                <div
                  className="h-full bg-[#ff9d00]"
                  style={{ width: `${((beat + 1) / BEATS.length) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

function Estimator({ approved, attentive }: { approved: boolean; attentive: boolean }) {
  return (
    <div className="flex min-w-0 items-center gap-2.5">
      <svg viewBox="0 0 64 64" className="size-11 shrink-0" aria-hidden>
        <circle cx="32" cy="32" r="32" fill="#f4e7d6" />
        <path d="M12 60c3-14 11-20 20-20s17 6 20 20" fill="#2a261f" />
        <circle cx="32" cy="27" r="12" fill="#c68658" />
        <path d="M20 24c1.5-11 22.5-11 24 1-5-5-19-5-24-1z" fill="#241c16" />
        <circle cx="27.5" cy="28" r="1.15" fill="#241c16" />
        <circle cx="36.5" cy="28" r="1.15" fill="#241c16" />
        <path d="M28.2 33.2c1.6 1.6 5.8 1.6 7.6 0" fill="none" stroke="#6a3d28" strokeWidth="1.2" strokeLinecap="round" />
        {attentive && <circle cx="50" cy="14" r="5" fill="#ff9d00" />}
      </svg>
      <div className="min-w-0">
        <p className="text-[13px] font-semibold text-[#17140f]">Shop engineer</p>
        <p className="truncate text-[12px] text-[#5c5348]">
          {approved ? "Approved. On to the next job." : "Watches the quote come together."}
        </p>
      </div>
    </div>
  );
}

function MiniHoneycomb({ beat }: { beat: number }) {
  const lane = [4, 72, 36, 16, 24, 20, 64, 100];
  return (
    <motion.div
      className="pointer-events-none absolute left-3 top-3 z-10 sm:left-4"
      style={{ willChange: "transform" }}
      animate={{ y: lane[beat] }}
      transition={{ type: "spring", bounce: 0.15, visualDuration: 0.4 }}
      aria-hidden
    >
      <motion.span
        className="absolute -left-1 top-1 h-3 w-5 rounded-full bg-white"
        style={{ willChange: "transform" }}
        animate={{ scaleY: [1, 0.45, 1] }}
        transition={{ duration: 0.42, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.img
        src="/icon2.svg"
        alt=""
        className="relative h-11 w-11"
        style={{ willChange: "transform" }}
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.div>
  );
}

function EngineerFigure({ approved, receiving }: { approved: boolean; receiving: boolean }) {
  return (
    <div className="flex flex-col items-center text-center">
      <svg viewBox="0 0 120 150" className="h-36 w-auto" aria-hidden>
        <path d="M18 150c4-28 18-44 42-44s38 16 42 44" fill="#2a261f" />
        <path d="M38 108h44l6 42H32z" fill="#3a342c" />
        <path d="M46 108h10l-2 42H44z" fill="#ff9d00" />
        <circle cx="60" cy="62" r="26" fill="#c68658" />
        <path d="M36 56c4-24 44-24 48 2-10-10-38-10-48-2z" fill="#241c16" />
        <circle cx="50" cy="64" r="2" fill="#241c16" />
        <circle cx="70" cy="64" r="2" fill="#241c16" />
        <path d="M52 74c4 3 12 3 16 0" fill="none" stroke="#6a3d28" strokeWidth="1.6" strokeLinecap="round" />
        {receiving && <circle cx="96" cy="28" r="8" fill="#ff9d00" />}
        {approved && <circle cx="96" cy="28" r="10" fill="#17140f" />}
        {approved && (
          <path d="M91 28.5 95 32.5 102 24" fill="none" stroke="#ff9d00" strokeWidth="2" />
        )}
      </svg>
      <p className="mt-1 text-[12px] font-semibold text-[#17140f]">{approved ? "Moves on" : "At the desk"}</p>
    </div>
  );
}

function Beat({ beat, approved }: { beat: number; approved: boolean }) {
  if (beat === 0) return <Arrives />;
  if (beat === 1) return <Scan />;
  if (beat === 2) return <Feasibility />;
  if (beat === 3) return <Routing times={false} />;
  if (beat === 4) return <Routing times />;
  if (beat === 5) return <Extracted />;
  if (beat === 6) return <Quoted />;
  return <Approve approved={approved} />;
}

function Row({ children, delay }: { children: ReactNode; delay: number }) {
  return (
    <motion.div {...rise} transition={{ delay, duration: 0.32, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

function Arrives() {
  return (
    <div className="flex h-full flex-col justify-center gap-3">
      <Row delay={0.05}>
        <article className="rounded-xl border border-[#e4ddd2] bg-white px-3.5 py-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8a5a12]">Email</p>
          <p className="mt-1 text-[15px] font-semibold text-[#17140f]">New RFQ — spur gear</p>
          <p className="mt-1 text-[13px] text-[#3d362e]">{PART_NO}_drawing.pdf attached</p>
        </article>
      </Row>
      <Row delay={0.28}>
        <article className="rounded-xl border border-[#d7ead0] bg-[#f3faf1] px-3.5 py-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#2f6a32]">WhatsApp</p>
          <p className="mt-1 text-[14px] text-[#17301a]">Drawing attached. Please quote.</p>
        </article>
      </Row>
    </div>
  );
}

function Scan() {
  return (
    <div className="relative flex h-full items-center">
      <div className="relative w-full max-w-[320px] overflow-hidden rounded-lg border border-[#1c1915] bg-white">
        <MiniGear />
        <motion.div
          className="absolute inset-x-2 h-0.5 bg-[#ff9d00] shadow-[0_0_12px_2px_rgba(255,157,0,0.7)]"
          initial={{ top: "12%" }}
          animate={{ top: "82%" }}
          transition={{ duration: 2.2, ease: "linear" }}
        />
      </div>
    </div>
  );
}

function MiniGear() {
  return (
    <svg viewBox="0 0 280 150" className="h-auto w-full" aria-hidden>
      <text x="12" y="18" fill="#1c1915" fontSize="11" fontFamily="ui-sans-serif, system-ui, sans-serif">
        SPUR GEAR · {PART_NO}
      </text>
      <circle cx="78" cy="86" r="36" fill="#f4f1eb" stroke="#1c1915" strokeWidth="1.2" />
      <circle cx="78" cy="86" r="28" fill="none" stroke="#8a8176" strokeWidth="0.7" strokeDasharray="2 2" />
      <circle cx="78" cy="86" r="10" fill="#fff" stroke="#1c1915" strokeWidth="1" />
      {Array.from({ length: 18 }).map((_, i) => {
        const a = (i / 18) * Math.PI * 2;
        const x1 = 78 + Math.cos(a) * 32;
        const y1 = 86 + Math.sin(a) * 32;
        const x2 = 78 + Math.cos(a) * 40;
        const y2 = 86 + Math.sin(a) * 40;
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#1c1915" strokeWidth="2.2" />;
      })}
      <text x="128" y="58" fill="#1c1915" fontSize="11" fontFamily="ui-sans-serif, system-ui, sans-serif">
        20MnCr5
      </text>
      <text x="128" y="78" fill="#1c1915" fontSize="11" fontFamily="ui-sans-serif, system-ui, sans-serif">
        Module 2.5 · 32 teeth
      </text>
      <text x="128" y="98" fill="#1c1915" fontSize="11" fontFamily="ui-sans-serif, system-ui, sans-serif">
        PCD 80 · face 20
      </text>
      <text x="128" y="118" fill="#6a3d00" fontSize="11" fontFamily="ui-sans-serif, system-ui, sans-serif">
        Case carburise 58–62 HRC
      </text>
    </svg>
  );
}

function Feasibility() {
  const lines = ["Module 2.5 is inside the hobber range", "32 teeth, face width 20 mm", "Case carburising stays on the route"];
  return (
    <div className="flex h-full flex-col justify-center gap-2.5">
      {lines.map((line, index) => (
        <Row key={line} delay={0.08 + index * 0.22}>
          <p className="flex items-start gap-2 text-[14px] text-[#17140f]">
            <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-[#17140f] text-[#ff9d00]">
              <svg viewBox="0 0 16 16" className="size-3" aria-hidden>
                <path d="M3.2 8.2 6.3 11.4 12.8 4.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </span>
            {line}
          </p>
        </Row>
      ))}
      <Row delay={0.8}>
        <p className="mt-1 text-[15px] font-semibold text-[#17140f]">Feasible. The shop can take it.</p>
      </Row>
    </div>
  );
}

function Routing({ times }: { times: boolean }) {
  const rows = [
    ["10", "Turn blank", "CNC lathe", "4.8 min"],
    ["20", "Hob teeth", "Gear hobber", "7.4 min"],
    ["30", "Case carburise", "Furnace", "Lot"],
    ["40", "Grind flanks and bore", "Tooth grinder", "9.6 min"],
  ];
  return (
    <div className="flex h-full flex-col justify-center">
      <ul>
        {rows.map((row, index) => (
          <Row key={row[0]} delay={0.06 + index * 0.16}>
            <li className="grid grid-cols-[28px_minmax(0,1fr)_auto] items-baseline gap-2 border-t border-[#efeae3] py-2 text-[13px] sm:text-[14px]">
              <span className="tabular-nums text-[#6a6156]">{row[0]}</span>
              <span className="font-medium text-[#17140f]">
                {row[1]}
                <span className="mt-0.5 block text-[12px] font-normal text-[#5c5348]">{row[2]}</span>
              </span>
              <span className="tabular-nums font-semibold text-[#17140f]">{times ? row[3] : "—"}</span>
            </li>
          </Row>
        ))}
      </ul>
    </div>
  );
}

function Extracted() {
  const chips = ["20MnCr5", "58–62 HRC", "Case 0.8–1.2 mm", "Ø25 H7", "DIN 3962 class 7", "Qty 250"];
  return (
    <div className="flex h-full flex-col justify-center">
      <div className="flex flex-wrap gap-2">
        {chips.map((chip, index) => (
          <motion.span
            key={chip}
            className="rounded-full bg-white px-3 py-1.5 text-[13px] font-semibold text-[#17140f] shadow-[0_8px_20px_-16px_rgba(23,20,15,0.8)]"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 + index * 0.12, duration: 0.3 }}
          >
            {chip}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

function Quoted() {
  const lines = [
    ["Material, shop rate", "₹148"],
    ["Machines, shop rate", "₹1,028"],
    ["Heat treat", "₹390"],
  ];
  return (
    <div className="flex h-full flex-col justify-center">
      <ul>
        {lines.map((line, index) => (
          <Row key={line[0]} delay={0.08 + index * 0.16}>
            <li className="flex items-baseline justify-between gap-3 border-t border-[#efeae3] py-2 text-[14px]">
              <span className="text-[#3d362e]">{line[0]}</span>
              <span className="tabular-nums font-semibold text-[#17140f]">{line[1]}</span>
            </li>
          </Row>
        ))}
      </ul>
      <Row delay={0.62}>
        <p className="mt-3 text-right text-[18px] font-semibold tabular-nums text-[#17140f]">Piece {PIECE_PRICE}</p>
      </Row>
    </div>
  );
}

function Approve({ approved }: { approved: boolean }) {
  return (
    <div className="flex h-full flex-col items-start justify-center gap-4">
      <div>
        <p className="text-[12px] font-medium text-[#5c5348]">Draft quote</p>
        <p className="mt-1 text-[20px] font-semibold tracking-[-0.03em] text-[#17140f]">
          Spur gear · 250 pcs · {PIECE_PRICE}
        </p>
        <p className="mt-1 text-[14px] text-[#3d362e]">Ready for the engineer. Nothing left to calculate.</p>
      </div>
      {approved ? (
        <p className="inline-flex items-center gap-2 rounded-full bg-[#17140f] px-4 py-2 text-[14px] font-semibold text-[#f7f5f1]">
          <svg viewBox="0 0 16 16" className="size-4" aria-hidden>
            <path d="M3 8.2 6.2 11.5 13 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          </svg>
          Approved
        </p>
      ) : (
        <span className="inline-flex rounded-full bg-[#ff9d00] px-4 py-2 text-[14px] font-semibold text-[#1a1206]">
          Approve quote
        </span>
      )}
    </div>
  );
}
