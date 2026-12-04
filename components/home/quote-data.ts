/** Synthetic spur-gear RFQ. Demo_RFQ and RFQ had no gear drawing package. */

export const QUOTE_ID = "Q-1842";
export const PART_NO = "SG-20M-32T";

export const SPECS: { label: string; value: string; note?: string }[] = [
  { label: "Material", value: "20MnCr5", note: "EN 10084" },
  { label: "Module", value: "2.5 mm" },
  { label: "Number of teeth", value: "32" },
  { label: "PCD", value: "80.00 mm" },
  { label: "Face width", value: "20 mm", note: "±0.05 after grind" },
  { label: "Pressure angle", value: "20°" },
  { label: "Tip diameter", value: "85.00 mm" },
  { label: "Root diameter", value: "73.75 mm" },
  { label: "Bore", value: "Ø25 H7", note: "Ground after heat treatment" },
  { label: "Tooth quality", value: "DIN 3962 class 7" },
  { label: "Tolerances", value: "ISO 2768-mK", note: "Unless stated" },
  { label: "Quantity", value: "250" },
];

export const NOTES = [
  "Case carburise and harden to 58–62 HRC.",
  "Effective case depth 0.8–1.2 mm.",
  "Grind tooth flanks and bore after heat treatment.",
  "Deburr 0.2 mm max. No weld repair.",
];

export const ROUTE: {
  op: string;
  name: string;
  machine: string;
  time: string;
  cost: string;
  critical?: boolean;
}[] = [
  { op: "10", name: "Turn blank, face, and bore", machine: "CNC lathe", time: "4.8 min", cost: "₹168" },
  { op: "20", name: "Hob teeth", machine: "Gear hobber", time: "7.4 min", cost: "₹312" },
  {
    op: "30",
    name: "Case carburise, 58–62 HRC, 0.8–1.2 mm",
    machine: "Carburising furnace",
    time: "Lot",
    cost: "₹390",
    critical: true,
  },
  { op: "40", name: "Grind flanks and bore", machine: "Tooth grinder", time: "9.6 min", cost: "₹548" },
  { op: "—", name: "Material, 20MnCr5, 0.82 kg", machine: "Bar stock", time: "—", cost: "₹148" },
];

export const PIECE_PRICE = "₹1,566";
export const LOT_PRICE = "₹3,91,500";
export const LEAD_TIME = "21 days";

export const QUESTIONS = [
  {
    q: "Confirm case depth measurement point?",
    a: "Mid-face, 0.5 × module below the tip.",
  },
  {
    q: "Confirm tooth flanks are ground after carburising?",
    a: "Yes. Grind flanks and bore after heat treatment.",
  },
];

export const STEPS: { id: string; label: string; scenes: number[]; text: string }[] = [
  {
    id: "arrives",
    label: "Arrives",
    scenes: [0],
    text: "The RFQ email lands with the drawing PDF and is pulled in.",
  },
  {
    id: "read",
    label: "Read",
    scenes: [1, 2],
    text: "The drawing is scanned. Specs, tolerances, quantity, and every note come off the sheet.",
  },
  {
    id: "quote",
    label: "Quote",
    scenes: [3, 4],
    text: "Heat treatment and the other critical points set the route, machines, cycle time, and cost. The shop engineer approves.",
  },
  {
    id: "qualify",
    label: "Qualify",
    scenes: [5],
    text: "The job is checked, and clarification questions are drafted for the buyer.",
  },
  {
    id: "clarify",
    label: "Clarify",
    scenes: [6],
    text: "The package is read again, and each clarification is resolved.",
  },
  {
    id: "close",
    label: "Close",
    scenes: [7],
    text: "Once it is clear, the quote is closed.",
  },
  {
    id: "track",
    label: "Track",
    scenes: [8],
    text: "The quote is sent, and tracking starts: Sent, Follow-up, Won.",
  },
];

export const SCENE_MS = 3700;
export const SCENE_COUNT = 9;

export function stepForScene(scene: number) {
  return STEPS.find((step) => step.scenes.includes(scene)) ?? STEPS[0];
}
