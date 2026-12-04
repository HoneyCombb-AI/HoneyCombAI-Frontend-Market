import type { Metadata } from "next";
import { DemoForm } from "@/components/book/demo-form";

export const metadata: Metadata = {
  title: "Book a demo | Honeycomb",
  description: "Request a demo of Honeycomb, the AI quoting team for precision manufacturers.",
};

export default function BookDemoPage() {
  return (
    <main className="mx-auto max-w-xl px-5 py-16 sm:px-8 sm:py-24">
      <h1 className="text-balance text-[2.4rem] font-semibold leading-[1.02] tracking-[-0.04em] text-[#17140f] sm:text-5xl">
        Book a meeting
      </h1>
      <p className="mt-4 text-[17px] leading-relaxed text-[#3d362e]">
        Tell us about the quotes you run. We will open an email to ankush@honeycombai.in, with shahzad@honeycombai.in copied.
      </p>
      <DemoForm />
    </main>
  );
}
