import Link from "next/link";
import { AnimatedSection } from "@/components/AnimatedSection";
import { CTAContactBand } from "@/components/CTAContactBand";

const HERO_IMAGE = "/gallery/truck-repair-workshop.jpg";
const SERVICE_INTERVALS: string[] = [
  "Fluid and filter change every 400,000-800,000 km (or per OEM spec)",
  "Intermediate inspection (filter, pressure tests) every 200,000-300,000 km",
  "Difficulty shifting, slipping, or delayed engagement",
];
const EARLY_INSPECTIONS: string[] = [
  "After heavy towing hauls",
  "After overheating events or cooling loss",
  "Pre-winter inspection before sub-zero exposure",
];
const COMMON_ISSUES: string[] = [
  "Slipping gears or delayed engagement",
  "Worn clutch packs, seals, or bushings",
  "Overheating from low or degraded fluid",
  "Hard shifting or gear crunching",
  "Electronic control or sensor faults",
];
const WINTER_RISKS: string[] = [
  "Fluid thickening in extreme cold causing sluggish shifts",
  "Component contraction leading to leaks or gaps",
  "Hard shifting or binding until fluid warms up",
  "Condensation or moisture freezing in gearcases or lines",
];
const PREVENTIVE_TIPS: string[] = [
  "Use winter-grade or synthetic fluids with low pour points",
  "Warm up gently before hard shifting",
  "Inspect seals before deep freeze",
  "Park indoors or use component heaters where possible",
];
const PROCESS_TASKS: string[] = [
  "Complete electronic and hydraulic diagnostics for Eaton, Allison, Fuller",
  "Fluid flush, filter replacement, and cooler line cleaning",
  "Rebuild of clutch packs, bands, seals, and bushings (OEM-spec parts)",
  "Pressure testing, calibration, and shift timing adjustments",
  "Winter-condition testing and cold-start simulation",
];
const REASONS: string[] = [
  "Deep experience with heavy-duty transmissions in harsh climates",
  "Transparent diagnostics—you see the issue before repair",
  "Preventive maintenance programs tailored for Manitoba weather",
  "Focus on long-term reliability, not quick fixes",
];

export default function Page() {
  return (
    <main>
      <section className="relative isolate flex h-[400px] items-center justify-center overflow-hidden bg-blue text-center">
        <div
          aria-hidden
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${HERO_IMAGE})`,
            backgroundPosition: "center center",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
          }}
        />
        <div aria-hidden className="absolute inset-0 bg-blue/40" />
        <div className="relative w-full px-4">
          <div className="mx-auto max-w-4xl">
            <h1 className="text-4xl font-bold text-white sm:text-5xl">Transmission Services &amp; Repair</h1>
            <p className="mt-6 text-lg text-white/90">
              Expert maintenance, diagnostics, and rebuilds for Eaton, Allison, Fuller, and other heavy-duty transmissions.
            </p>
            <Link
              href="/contact"
              className="mt-10 inline-flex items-center justify-center rounded bg-red px-6 py-3 font-semibold text-white transition hover:bg-red/90"
            >
              Schedule a Transmission Evaluation
            </Link>
          </div>
        </div>
      </section>

      <AnimatedSection>
        <section className="bg-white py-16">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mx-auto max-w-3xl text-center text-blue">
              <h2 className="text-3xl font-semibold text-red">When Transmission Service Matters</h2>
              <p className="mt-6 text-base text-blue/80">
                Transmissions operate under extreme torque, heat, and load stress. Over time, fluid degradation, clutch wear, and gear damage can reduce shifting performance and reliability&mdash;particularly in long-haul or heavy-load use common on Manitoba freight routes.
              </p>
              <div className="mt-10 grid gap-8 text-left sm:grid-cols-2">
                <div>
                  <h3 className="text-xl font-semibold text-red">Service Intervals</h3>
                  <ul className="mt-4 list-disc space-y-2 pl-6 text-blue/80">
                    {SERVICE_INTERVALS.map((interval) => (
                      <li key={interval}>{interval}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-red">Inspect Early When</h3>
                  <ul className="mt-4 list-disc space-y-2 pl-6 text-blue/80">
                    {EARLY_INSPECTIONS.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto max-w-6xl px-4">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded border border-gray bg-white p-6 shadow-sm">
                <h3 className="text-2xl font-semibold text-red">Common Issues We See</h3>
                <ul className="mt-6 list-disc space-y-3 pl-6 text-blue/80">
                  {COMMON_ISSUES.map((issue) => (
                    <li key={issue}>{issue}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded border border-gray bg-white p-6 shadow-sm">
                <h3 className="text-2xl font-semibold text-red">Winter Watch - Manitoba Risks</h3>
                <ul className="mt-6 list-disc space-y-3 pl-6 text-blue/80">
                  {WINTER_RISKS.map((risk) => (
                    <li key={risk}>{risk}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-10 rounded border border-gray bg-white p-6 shadow-sm">
              <h3 className="text-2xl font-semibold text-red">Preventive Tips</h3>
              <ul className="mt-6 list-disc space-y-3 pl-6 text-blue/80">
                {PREVENTIVE_TIPS.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mx-auto max-w-4xl rounded border border-gray bg-white p-8 shadow-sm text-blue">
              <h2 className="text-center text-3xl font-semibold text-red">How Reeset Handles It</h2>
              <p className="mt-6 text-base text-blue/80">
                At Reeset, our approach blends diagnostics, precision repair, and heavy-duty experience to keep your transmission shifting strong.
              </p>
              <ul className="mt-6 list-disc space-y-3 pl-6 text-blue/80">
                {PROCESS_TASKS.map((task) => (
                  <li key={task}>{task}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mx-auto max-w-4xl rounded border border-gray bg-white p-8 shadow-sm text-blue">
              <h2 className="text-center text-3xl font-semibold text-red">Why Choose Reeset</h2>
              <ul className="mt-6 list-disc space-y-3 pl-6 text-blue/80">
                {REASONS.map((reason) => (
                  <li key={reason}>{reason}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <CTAContactBand
          headline="Don't let transmission trouble slow you down."
          description="Book a detailed transmission evaluation and keep your fleet running confidently through every season."
          buttonLabel="Book a Transmission Evaluation"
        />
      </AnimatedSection>
    </main>
  );
}
