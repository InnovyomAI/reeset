import Link from "next/link";
import { AnimatedSection } from "@/components/AnimatedSection";
import { CTAContactBand } from "@/components/CTAContactBand";

const HERO_IMAGE = "/gallery/truck-tire-repair.jpg";
const INSPECTION_POINTS: string[] = [
  "Full brake inspection every 80,000-120,000 km (or at least annually)",
  "Air-brake checks at each preventive maintenance visit (25,000-30,000 km)",
];
const WARNING_SIGNS: string[] = [
  "Soft or spongy pedal feel",
  "Increased stopping distance",
  "Uneven braking or pulling",
  "Warning lights or ABS faults",
];
const COMMON_ISSUES: string[] = [
  "Worn or glazed brake shoes/linings",
  "Worn or out-of-round drums/rotors",
  "Faulty slack adjusters, S-cams, or bushings",
  "Air line or valve leaks/wear",
  "ABS sensor failures or wiring faults",
];
const WINTER_CHALLENGES: string[] = [
  "Moisture in air tanks freezing, causing blockages",
  "Salt corrosion on drums/linkages",
  "Brake drums locking when wet in freezing temps",
  "Condensation inside lines forming ice",
  "Brittle seals increasing air-leak risk",
];
const PREVENTIVE_TIPS: string[] = [
  "Drain air tanks regularly to avoid moisture freeze",
  "Use quality air dryers and replace filters on schedule",
  "Inspect slack adjusters and cams before winter",
  "Apply anti-corrosion treatments to exposed parts",
  "Perform a warm-up brake cycle before heavy braking",
];
const PROCESS_TASKS: string[] = [
  "Full air-brake diagnostics (leak tests, cut-in/out pressures, efficiency)",
  "Drum, shoe, and lining inspection or replacement",
  "Adjustment of slack adjusters, S-cams, and linkages",
  "ABS and sensor diagnostics, wiring inspection & replacement",
  "Post-repair pressure testing and brake-performance verification",
];
const REASONS: string[] = [
  "Expertise in heavy-duty air-brake systems under cold-weather stress",
  "Transparent inspection reports (clearances & pressures)",
  "Preventive focus — fix small issues before failures",
  "Proven compliance — braking reliability even in sub-zero Manitoba winters",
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
          <div className="mx-auto max-w-4xl text-white">
            <h1 className="text-4xl font-bold sm:text-5xl">Brake Systems Inspection &amp; Repair</h1>
            <p className="mt-4 text-lg text-white/90">
              Comprehensive air, drum, and ABS brake service for Class 8 trucks — dependable performance in all weather.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center justify-center rounded bg-red px-6 py-3 font-semibold text-white transition hover:bg-red/90"
            >
              Schedule a Brake Inspection
            </Link>
          </div>
        </div>
      </section>

      <AnimatedSection>
        <section className="bg-white py-16">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mx-auto max-w-3xl text-blue text-center">
              <h2 className="text-3xl font-semibold text-red">When Brake Service Matters</h2>
              <p className="mt-6 text-base text-blue/80">
                Your braking system is among the most critical safety components on a heavy-duty truck. Over time, brake shoes, drums, lines, and air systems degrade — especially under heavy loads and Manitoba’s extreme weather cycles.
              </p>
              <ul className="mt-8 list-disc space-y-3 pl-6 text-left text-blue/80">
                {INSPECTION_POINTS.map((point) => (
                  <li key={point}>{point}</li>
                ))}
                <li>
                  Immediate inspection if you notice:
                  <ul className="mt-3 list-disc space-y-2 pl-6">
                    {WARNING_SIGNS.map((warning) => (
                      <li key={warning}>{warning}</li>
                    ))}
                  </ul>
                </li>
              </ul>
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
                <h3 className="text-2xl font-semibold text-red">Winter Watch - Manitoba Conditions</h3>
                <ul className="mt-6 list-disc space-y-3 pl-6 text-blue/80">
                  {WINTER_CHALLENGES.map((challenge) => (
                    <li key={challenge}>{challenge}</li>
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
            <div className="mx-auto max-w-3xl rounded border border-gray bg-white p-8 shadow-sm text-blue">
              <h2 className="text-center text-3xl font-semibold text-red">How Reeset Handles It</h2>
              <p className="mt-6 text-base text-blue/80">
                At Reeset Truck &amp; Trailer, our brake services are built for safety, compliance, and reliability through Manitoba’s challenging seasons.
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
            <div className="mx-auto max-w-3xl rounded border border-gray bg-white p-8 shadow-sm text-blue">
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
          headline="Don’t risk it — braking reliability is non-negotiable."
          description="Keep your fleet safe with certified inspections and precise brake repairs tailored to Manitoba roads."
          buttonLabel="Book a Brake Inspection"
        />
      </AnimatedSection>
    </main>
  );
}
