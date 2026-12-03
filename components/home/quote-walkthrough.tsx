"use client";

import { useEffect, useState, type ReactNode } from "react";
import { GearDrawing } from "./gear-drawing";
import {
  LEAD_TIME,
  LOT_PRICE,
  NOTES,
  PART_NO,
  PIECE_PRICE,
  QUESTIONS,
  QUOTE_ID,
  ROUTE,
  SCENE_COUNT,
  SCENE_MS,
  SPECS,
  STEPS,
  stepForScene,
} from "./quote-data";

const NAV = [
  { label: "Inbox", scene: 0 },
  { label: "Drawing", scene: 1 },
  { label: "Specs", scene: 2 },
  { label: "Quote", scene: 3 },
  { label: "Approval", scene: 4 },
  { label: "Questions", scene: 5 },
  { label: "Close", scene: 7 },
  { label: "Pipeline", scene: 8 },
];

function navActive(scene: number, itemScene: number) {
  if (itemScene === 5) return scene === 5 || scene === 6;
  return scene === itemScene;
}

export function QuoteWalkthrough() {
  const [scene, setScene] = useState(0);
  const [paused, setPaused] = useState(false);
  const [approved, setApproved] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduceMotion(media.matches);
    apply();
    media.addEventListener("change", apply);
    const forced = Number(new URLSearchParams(window.location.search).get("scene"));
    if (Number.isInteger(forced) && forced >= 0 && forced < SCENE_COUNT) {
      setScene(forced);
      setPaused(true);
    }
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = window.setTimeout(() => {
      setScene((current) => (current + 1) % SCENE_COUNT);
    }, SCENE_MS);
    return () => window.clearTimeout(timer);
  }, [scene, paused, reduceMotion]);

  useEffect(() => {
    if (scene !== 4) {
      setApproved(false);
      return;
    }
    const timer = window.setTimeout(() => setApproved(true), reduceMotion ? 0 : 1600);
    return () => window.clearTimeout(timer);
  }, [scene, reduceMotion]);

  const step = stepForScene(scene);

  return (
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
            {STEPS.map((item) => {
              const active = item.id === step.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setScene(item.scenes[0]);
                      setPaused(false);
                    }}
                    className={`w-full rounded-xl px-3 py-2.5 text-left transition-colors ${
                      active ? "bg-white shadow-[0_8px_24px_-18px_rgba(23,20,15,0.8)]" : "hover:bg-white/70"
                    }`}
                    aria-current={active ? "step" : undefined}
                  >
                    <span className={`block text-[15px] font-semibold ${active ? "text-[#17140f]" : "text-[#6a6156]"}`}>
                      {item.label}
                    </span>
                    <span className={`mt-0.5 block text-[13px] leading-snug ${active ? "text-[#3d362e]" : "text-[#5c5348]"}`}>
                      {item.text}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
          <div className="mt-5 flex min-w-0 max-w-full gap-2 overflow-x-auto pb-1 lg:hidden">
            {STEPS.map((item) => {
              const active = item.id === step.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setScene(item.scenes[0]);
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
          <p className="mt-3 text-[14px] leading-relaxed text-[#5c5348] lg:hidden">{step.text}</p>
        </div>

        <div data-walkthrough className="min-w-0 overflow-hidden rounded-2xl border border-[#e4ddd2] bg-white shadow-[0_22px_50px_-28px_rgba(23,20,15,0.55)]">
          <div className="flex items-center gap-3 border-b border-[#efeae3] px-4 py-3">
            <span className="flex gap-1.5" aria-hidden>
              <i className="size-2.5 rounded-full bg-[#eadfd2]" />
              <i className="size-2.5 rounded-full bg-[#eadfd2]" />
              <i className="size-2.5 rounded-full bg-[#eadfd2]" />
            </span>
            <span className="text-[13px] font-semibold text-[#17140f]">Honeycomb Quoting</span>
            <span className="ml-auto text-[12px] tabular-nums text-[#6a6156]">{QUOTE_ID}</span>
            <button
              type="button"
              onClick={() => setPaused((value) => !value)}
              className="rounded-full border border-[#e4ddd2] px-2.5 py-1 text-[12px] font-semibold text-[#3d362e]"
            >
              {paused ? "Play" : "Pause"}
            </button>
          </div>

          <div className="grid min-h-[440px] md:grid-cols-[132px_minmax(0,1fr)]">
            <nav className="hidden flex-col gap-0.5 border-r border-[#efeae3] bg-[#fbfaf7] p-2 md:flex" aria-label="Quoting workspace">
              {NAV.map((item) => {
                const active = navActive(scene, item.scene);
                return (
                  <span
                    key={item.label}
                    className={`rounded-lg px-2.5 py-1.5 text-[12.5px] font-medium ${
                      active ? "bg-[#17140f] text-[#f7f5f1]" : "text-[#6a6156]"
                    }`}
                  >
                    {item.label}
                  </span>
                );
              })}
            </nav>

            <div className="relative min-h-[420px] min-w-0 overflow-hidden bg-[#fbfaf7]">
              <Scene scene={scene} approved={approved} reduceMotion={reduceMotion} />
            </div>
          </div>

          <div className="flex items-center gap-3 border-t border-[#efeae3] px-4 py-2.5">
            <p className="text-[12px] font-medium text-[#5c5348]">
              <span className="text-[#17140f]">{step.label}</span>
              <span className="px-1.5 text-[#c9bfb2]">/</span>
              <span className="tabular-nums">
                {scene + 1} of {SCENE_COUNT}
              </span>
            </p>
            <div className="ml-auto h-1 w-28 overflow-hidden rounded-full bg-[#efeae3]">
              <div
                className="h-full bg-[#ff9d00] transition-[width] duration-700 ease-out"
                style={{ width: `${((scene + 1) / SCENE_COUNT) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Scene({
  scene,
  approved,
  reduceMotion,
}: {
  scene: number;
  approved: boolean;
  reduceMotion: boolean;
}) {
  if (scene === 0) return <InboxScene />;
  if (scene === 1) return <ScanScene reduceMotion={reduceMotion} />;
  if (scene === 2) return <SpecsScene />;
  if (scene === 3) return <QuoteScene />;
  if (scene === 4) return <ApprovalScene approved={approved} />;
  if (scene === 5) return <QualifyScene />;
  if (scene === 6) return <ClarifyScene />;
  if (scene === 7) return <CloseScene />;
  return <TrackScene />;
}

function Panel({ children }: { children: ReactNode }) {
  return <div className="h-full p-4 sm:p-5">{children}</div>;
}

function InboxScene() {
  return (
    <Panel>
      <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#8a8176]">Inbox</p>
      <article className="mt-3 rounded-xl border border-[#e4ddd2] bg-white p-4 shadow-[0_10px_30px_-24px_rgba(23,20,15,0.7)]">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-[14px] font-semibold text-[#17140f]">Purchasing</p>
          <p className="text-[12px] text-[#6a6156]">Just now</p>
        </div>
        <h3 className="mt-1 text-[16px] font-semibold tracking-[-0.02em] text-[#17140f]">
          RFQ — Spur gear, qty 250
        </h3>
        <p className="mt-2 text-[14px] leading-relaxed text-[#3d362e]">
          Please quote the attached drawing package. Material is called on the sheet. Need pricing and lead time.
        </p>
        <div className="mt-4 flex items-center justify-between gap-3 rounded-lg border border-[#efeae3] bg-[#fbfaf7] px-3 py-2.5">
          <div>
            <p className="text-[13px] font-semibold text-[#17140f]">{PART_NO}_drawing.pdf</p>
            <p className="text-[12px] text-[#6a6156]">Drawing package · 1 page · 842 KB</p>
          </div>
          <span className="rounded-full bg-[#17140f] px-2.5 py-1 text-[12px] font-semibold text-[#f7f5f1]">
            Pulled in
          </span>
        </div>
      </article>
      <p className="mt-3 text-[13px] text-[#5c5348]">
        Filed as {QUOTE_ID}. No other attachments.
      </p>
    </Panel>
  );
}

function ScanScene({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <div className="relative h-full">
      <div className="h-full overflow-hidden">
        <GearDrawing />
      </div>
      {!reduceMotion && <div className="hc-scan pointer-events-none absolute inset-x-6 top-6 h-px bg-[#ff9d00] shadow-[0_0_12px_2px_rgba(255,157,0,0.65)]" />}
      <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap gap-2">
        <span className="rounded-full bg-[#17140f] px-2.5 py-1 text-[12px] font-medium text-[#f7f5f1]">Reading title block</span>
        <span className="rounded-full bg-white/95 px-2.5 py-1 text-[12px] font-medium text-[#17140f] shadow-sm">20MnCr5</span>
        <span className="rounded-full bg-white/95 px-2.5 py-1 text-[12px] font-medium text-[#17140f] shadow-sm">Module 2.5</span>
      </div>
    </div>
  );
}

function SpecsScene() {
  return (
    <Panel>
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-[15px] font-semibold text-[#17140f]">Extracted from {PART_NO}</h3>
        <span className="text-[12px] text-[#6a6156]">Drawing notes included</span>
      </div>
      <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-3">
        {SPECS.map((spec) => (
          <div key={spec.label} className="border-t border-[#efeae3] pt-2">
            <dt className="text-[11px] font-medium text-[#6a6156]">{spec.label}</dt>
            <dd className="text-[14px] font-semibold tabular-nums text-[#17140f]">{spec.value}</dd>
            {spec.note && <dd className="text-[11px] text-[#6a6156]">{spec.note}</dd>}
          </div>
        ))}
      </dl>
      <ul className="mt-4 space-y-1 border-t border-[#efeae3] pt-3">
        {NOTES.map((note) => (
          <li key={note} className="text-[13px] leading-snug text-[#3d362e]">
            {note}
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function QuoteScene() {
  return (
    <Panel>
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-[15px] font-semibold text-[#17140f]">Quote built on the critical callouts</h3>
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        <span className="rounded-full bg-[#fff1d6] px-2.5 py-1 text-[12px] font-semibold text-[#6a3d00]">
          Case carburise 58–62 HRC
        </span>
        <span className="rounded-full bg-[#fff1d6] px-2.5 py-1 text-[12px] font-semibold text-[#6a3d00]">
          Case depth 0.8–1.2 mm
        </span>
      </div>
      <div className="mt-3 max-w-full overflow-x-auto">
        <table className="w-full min-w-[420px] text-left text-[13px]">
          <thead className="text-[11px] font-medium text-[#6a6156]">
            <tr>
              <th className="pb-1.5 font-medium">Op</th>
              <th className="pb-1.5 font-medium">Work</th>
              <th className="pb-1.5 font-medium">Machine</th>
              <th className="pb-1.5 text-right font-medium">Time</th>
              <th className="pb-1.5 text-right font-medium">Cost</th>
            </tr>
          </thead>
          <tbody>
            {ROUTE.map((row) => (
              <tr key={row.op + row.name} className={row.critical ? "bg-[#fff7e8]" : undefined}>
                <td className="border-t border-[#efeae3] py-1.5 tabular-nums text-[#6a6156]">{row.op}</td>
                <td className="border-t border-[#efeae3] py-1.5 pr-3 font-medium text-[#17140f]">{row.name}</td>
                <td className="border-t border-[#efeae3] py-1.5 text-[#3d362e]">{row.machine}</td>
                <td className="border-t border-[#efeae3] py-1.5 text-right tabular-nums text-[#3d362e]">{row.time}</td>
                <td className="border-t border-[#efeae3] py-1.5 text-right tabular-nums font-semibold text-[#17140f]">{row.cost}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-right text-[14px] font-semibold tabular-nums text-[#17140f]">
        Piece price {PIECE_PRICE}
      </p>
    </Panel>
  );
}

function ApprovalScene({ approved }: { approved: boolean }) {
  return (
    <Panel>
      <p className="text-[12px] font-medium text-[#6a6156]">With the shop engineer</p>
      <h3 className="mt-1 text-[20px] font-semibold tracking-[-0.03em] text-[#17140f]">
        {QUOTE_ID} · Spur gear · 250 pcs
      </h3>
      <dl className="mt-4 grid grid-cols-3 gap-3">
        <div>
          <dt className="text-[12px] text-[#6a6156]">Piece</dt>
          <dd className="text-[18px] font-semibold tabular-nums">{PIECE_PRICE}</dd>
        </div>
        <div>
          <dt className="text-[12px] text-[#6a6156]">Lot</dt>
          <dd className="text-[18px] font-semibold tabular-nums">{LOT_PRICE}</dd>
        </div>
        <div>
          <dt className="text-[12px] text-[#6a6156]">Lead time</dt>
          <dd className="text-[18px] font-semibold">{LEAD_TIME}</dd>
        </div>
      </dl>
      <p className="mt-4 text-[13px] leading-relaxed text-[#3d362e]">
        Route holds the case-carburising step at 58–62 HRC and 0.8–1.2 mm case depth, then grind.
      </p>
      <div className="mt-5">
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
    </Panel>
  );
}

function QualifyScene() {
  return (
    <Panel>
      <h3 className="text-[15px] font-semibold text-[#17140f]">Qualified against the shop</h3>
      <ul className="mt-3 space-y-1.5 text-[13px] text-[#3d362e]">
        <li>Module 2.5 and 32 teeth are inside the hobber range.</li>
        <li>Class 7 needs a grind after heat treatment. The grinder can hold it.</li>
        <li>Case carburising stays on the route as its own operation.</li>
      </ul>
      <div className="mt-4 rounded-xl border border-[#e4ddd2] bg-white p-3.5">
        <p className="text-[12px] font-semibold text-[#6a6156]">Draft to the buyer</p>
        <ul className="mt-2 space-y-2">
          {QUESTIONS.map((item) => (
            <li key={item.q} className="text-[14px] font-medium text-[#17140f]">
              {item.q}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[12px] text-[#6a6156]">Not sent. Waiting in the draft.</p>
      </div>
    </Panel>
  );
}

function ClarifyScene() {
  return (
    <Panel>
      <h3 className="text-[15px] font-semibold text-[#17140f]">Package read. Clarifications resolved.</h3>
      <ul className="mt-3 space-y-3">
        {QUESTIONS.map((item) => (
          <li key={item.q} className="rounded-xl border border-[#e4ddd2] bg-white px-3.5 py-3">
            <p className="text-[14px] font-medium text-[#17140f]">{item.q}</p>
            <p className="mt-1 text-[13px] text-[#3d362e]">{item.a}</p>
            <p className="mt-1.5 text-[12px] font-semibold text-[#6a3d00]">Resolved</p>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function CloseScene() {
  return (
    <Panel>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[12px] font-medium text-[#6a6156]">{QUOTE_ID}</p>
          <h3 className="mt-1 text-[22px] font-semibold tracking-[-0.03em] text-[#17140f]">Quote closed</h3>
        </div>
        <span className="rounded-full border border-[#17140f] px-3 py-1 text-[12px] font-semibold">Closed</span>
      </div>
      <dl className="mt-5 grid grid-cols-2 gap-4 text-[14px]">
        <div>
          <dt className="text-[#6a6156]">Part</dt>
          <dd className="font-semibold">Spur gear {PART_NO}</dd>
        </div>
        <div>
          <dt className="text-[#6a6156]">Quantity</dt>
          <dd className="font-semibold tabular-nums">250</dd>
        </div>
        <div>
          <dt className="text-[#6a6156]">Piece price</dt>
          <dd className="font-semibold tabular-nums">{PIECE_PRICE}</dd>
        </div>
        <div>
          <dt className="text-[#6a6156]">Lot</dt>
          <dd className="font-semibold tabular-nums">{LOT_PRICE}</dd>
        </div>
        <div>
          <dt className="text-[#6a6156]">Lead time</dt>
          <dd className="font-semibold">{LEAD_TIME}</dd>
        </div>
        <div>
          <dt className="text-[#6a6156]">Open questions</dt>
          <dd className="font-semibold">None</dd>
        </div>
      </dl>
    </Panel>
  );
}

function TrackScene() {
  const columns = ["Sent", "Follow-up", "Won"] as const;
  return (
    <Panel>
      <h3 className="text-[15px] font-semibold text-[#17140f]">Pipeline</h3>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {columns.map((column) => (
          <div key={column} className="min-h-[250px] rounded-xl bg-[#f3efe8] p-2">
            <p className="px-1 text-[12px] font-semibold text-[#5c5348]">{column}</p>
            {column === "Sent" && (
              <article className="mt-2 rounded-lg border border-[#e4ddd2] bg-white p-2.5 shadow-sm">
                <p className="text-[13px] font-semibold text-[#17140f]">{QUOTE_ID}</p>
                <p className="mt-0.5 text-[12px] leading-snug text-[#3d362e]">Spur gear · 250 pcs</p>
                <p className="mt-2 text-[12px] tabular-nums font-semibold">{PIECE_PRICE}</p>
                <p className="mt-2 text-[11px] font-medium text-[#6a3d00]">Tracking on</p>
              </article>
            )}
          </div>
        ))}
      </div>
    </Panel>
  );
}
