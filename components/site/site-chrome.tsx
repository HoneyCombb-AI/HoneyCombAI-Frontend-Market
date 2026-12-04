import Link from "next/link";

export function Logo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/icon2.svg" alt="" className={className} />
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#e7e0d6] bg-[#f7f5f1]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5 text-[#17140f]">
          <Logo />
          <span className="text-[17px] font-semibold tracking-[-0.03em]">Honeycomb</span>
        </Link>
        <nav className="flex items-center gap-2 sm:gap-3" aria-label="Primary">
          <Link
            href="/book-demo"
            className="rounded-full bg-[#17140f] px-4 py-2 text-[14px] font-semibold text-[#f7f5f1] transition-colors hover:bg-[#2a241c]"
          >
            Book a meeting
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-[#e7e0d6] bg-[#f7f5f1]">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div>
          <Link href="/" className="flex items-center gap-2.5 text-[#17140f]">
            <Logo className="h-7 w-7" />
            <span className="text-[16px] font-semibold tracking-[-0.03em]">Honeycomb</span>
          </Link>
          <p className="mt-3 max-w-xs text-[14px] leading-relaxed text-[#5c5348]">
            The AI quoting team for precision manufacturers.
          </p>
        </div>
        <div className="flex flex-col gap-3 text-[14px]">
          <a
            href="https://agents.honeycombai.in"
            className="font-semibold text-[#17140f] underline decoration-[#e7e0d6] underline-offset-4 hover:decoration-[#ff9d00]"
          >
            Agents
            <span className="mt-0.5 block font-normal text-[#5c5348]">AI agents for operations</span>
          </a>
          <Link href="/book-demo" className="text-[#17140f] hover:underline">
            Book a meeting
          </Link>
          <Link href="/privacy-policy" className="text-[#17140f] hover:underline">
            Privacy
          </Link>
          <a href="mailto:ankush@honeycombai.in" className="text-[#17140f] hover:underline">
            ankush@honeycombai.in
          </a>
        </div>
      </div>
      <div className="border-t border-[#e7e0d6]">
        <p className="mx-auto max-w-6xl px-5 py-4 text-[13px] text-[#5c5348] sm:px-8">
          © {new Date().getFullYear()} Honeycomb AI
        </p>
      </div>
    </footer>
  );
}
