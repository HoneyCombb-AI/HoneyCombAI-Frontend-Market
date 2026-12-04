import Link from "next/link";
import { QuoteWalkthrough } from "./quote-walkthrough";

const WORK = [
  { name: "Spur and helical gears", detail: "Module, teeth, PCD, face width, and the heat-treatment note." },
  { name: "Shafts and pinions", detail: "Diameters, keyways, shoulders, and hardness." },
  { name: "Housings and brackets", detail: "Bores, datums, flatness, and the machined faces." },
  { name: "Turned and milled details", detail: "Material, tolerances, and the finish the drawing actually calls." },
];

const SYSTEMS = ["Epicor", "SAP", "Tally", "Oracle", "Microsoft Dynamics", "Excel and email"];

const SECURITY = [
  { title: "Runs on AWS", detail: "The quoting workspace is hosted on AWS." },
  { title: "Zero data retention", detail: "Drawings are not kept after the quote is done." },
  { title: "Your drawings stay yours", detail: "The package you send is not used for anyone else." },
  { title: "Enterprise-grade security", detail: "Access, encryption, and handling built for a shop’s quoting data." },
];

export function HomePage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-8 pt-14 sm:px-8 sm:pt-20 lg:pb-10 lg:pt-24">
        <h1 className="max-w-[16ch] text-balance text-[2.7rem] font-semibold leading-[0.98] tracking-[-0.04em] text-[#17140f] sm:text-6xl lg:text-[4.5rem]">
          The AI quoting team made for precision manufacturers
        </h1>
        <p className="mt-6 text-[1.35rem] font-medium tracking-[-0.03em] text-[#17140f] sm:text-[1.7rem]">
          Quote faster. Win more jobs.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/book-demo"
            className="rounded-full bg-[#ff9d00] px-5 py-3 text-[15px] font-semibold text-[#1a1206] transition-colors hover:bg-[#f09400]"
          >
            Request a demo
          </Link>
          <Link
            href="/book-demo"
            className="rounded-full border border-[#17140f] px-5 py-3 text-[15px] font-semibold text-[#17140f] hover:bg-white"
          >
            Book a meeting
          </Link>
        </div>
      </section>

      <QuoteWalkthrough />

      <section className="border-y border-[#e7e0d6] bg-white" aria-label="Results">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 md:py-16">
          <div>
            <p className="text-[3.2rem] font-semibold leading-none tracking-[-0.04em] text-[#17140f] tabular-nums sm:text-6xl">
              2 hours
            </p>
            <p className="mt-3 max-w-[36ch] text-[17px] leading-relaxed text-[#3d362e]">
              A quote that used to take days now takes about 2 hours.
            </p>
          </div>
          <div>
            <p className="text-[3.2rem] font-semibold leading-none tracking-[-0.04em] text-[#17140f] tabular-nums sm:text-6xl">
              4 weeks
            </p>
            <p className="mt-3 max-w-[36ch] text-[17px] leading-relaxed text-[#3d362e]">To go live.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <h2 className="max-w-[14ch] text-balance text-[2rem] font-semibold leading-[1.05] tracking-[-0.035em] text-[#17140f] sm:text-5xl">
          The work it quotes
        </h2>
        <p className="mt-5 max-w-[62ch] text-[17px] leading-relaxed text-[#3d362e]">
          Drawing packages, not slide decks. A spur gear in 20MnCr5 is the one in the walkthrough: module 2.5, 32 teeth, PCD 80 mm, face width 20 mm, case carburised to 58–62 HRC.
        </p>
        <ul className="mt-10 divide-y divide-[#e7e0d6] border-y border-[#e7e0d6]">
          {WORK.map((item) => (
            <li key={item.name} className="grid gap-1 py-5 sm:grid-cols-[240px_1fr] sm:gap-8">
              <p className="text-[16px] font-semibold text-[#17140f]">{item.name}</p>
              <p className="text-[16px] leading-relaxed text-[#3d362e]">{item.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-[#17140f] text-[#f7f5f1]">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
          <h2 className="max-w-[16ch] text-balance text-[2rem] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-5xl">
            Works with what you already run
          </h2>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
            {SYSTEMS.map((name) => (
              <li key={name} className="text-[1.35rem] font-medium tracking-[-0.03em] text-[#f3efe8] sm:text-[1.6rem]">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <h2 className="max-w-[16ch] text-balance text-[2rem] font-semibold leading-[1.05] tracking-[-0.035em] text-[#17140f] sm:text-5xl">
          Enterprise-grade security
        </h2>
        <dl className="mt-10 grid gap-8 sm:grid-cols-2">
          {SECURITY.map((item) => (
            <div key={item.title} className="border-t border-[#e7e0d6] pt-4">
              <dt className="text-[18px] font-semibold text-[#17140f]">{item.title}</dt>
              <dd className="mt-2 max-w-[42ch] text-[15px] leading-relaxed text-[#3d362e]">{item.detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-y border-[#e7e0d6] bg-white">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <p className="text-[1.5rem] font-semibold tracking-[-0.03em] text-[#17140f] sm:text-[2rem]">
            Backed by Co-Create Ventures
          </p>
        </div>
      </section>

      <section className="bg-[#ff9d00]">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-16 sm:px-8 sm:py-20 md:flex-row md:items-center md:justify-between">
          <h2 className="text-balance text-[2.2rem] font-semibold leading-[1.02] tracking-[-0.04em] text-[#1a1206] sm:text-5xl">
            Quote faster. Win more jobs.
          </h2>
          <Link
            href="/book-demo"
            className="rounded-full bg-[#17140f] px-5 py-3 text-[15px] font-semibold text-[#f7f5f1] hover:bg-[#2a241c]"
          >
            Book a meeting
          </Link>
        </div>
      </section>
    </>
  );
}
