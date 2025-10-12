import Link from "next/link";
import { AnimatedSection } from "@/components/AnimatedSection";
import { CTAContactBand } from "@/components/CTAContactBand";

const HERO_IMAGE = "/gallery/safetyinspection.jpg";
const INSPECTION_REQUIREMENTS: string[] = [
  "Commercial trucks (gross weight over 4,500 kg): once every 12 months",
  "Semi-trailers, converter dollies, and full trailers: annually",
  "Additional inspection required after major collision repairs or structural changes",
];
const PRE_INSPECTION_TRIGGERS: string[] = [
  "Visible fluid leaks or brake wear",
  "Lighting or electrical malfunctions",
  "Suspension sagging or steering looseness",
  "Air pressure loss or brake performance decline",
];
const COMMON_ISSUES: string[] = [
  "Brake imbalance or air-system leaks",
  "Cracked drums or worn linings",
  "Excess steering play beyond safe limits",
  "Suspension component fatigue (leaf cracks, worn bushings)",
  "Lighting, wiring, or marker lamp faults",
  "Frame or crossmember corrosion",
  "Exhaust leaks or emission failures",
];
const WINTER_CONCERNS: string[] = [
  "Corrosion on frame, air tanks, and brake components from salt",
  "Frozen moisture in air lines causing pressure loss",
  "Battery weakness affecting lighting systems",
  "Cracked rubber parts from freeze cycles",
  "Alignment shifts from frost heave or pothole impacts",
];
const PREVENTIVE_TIPS: string[] = [
  "Rinse undercarriage regularly in winter to remove salt buildup",
  "Drain air tanks daily in sub-zero weather",
  "Schedule inspections before winter and spring thaw cycles",
  "Perform monthly checks on lights, brakes, and suspension",
];
const PROCESS_TASKS: string[] = [
  "Comprehensive 250-point inspection covering all vehicle systems",
  "Air-brake system testing and leak-down verification",
  "Issuance of official Manitoba Safety Certificate upon completion",
  "Advisory notes for future preventive maintenance",
  "Reporting of any defects requiring correction before certification",
];
const REASONS: string[] = [
  "Certified inspection facility authorized by the Province of Manitoba",
  "Experienced heavy-duty technicians for fleet and owner-operators",
  "Transparent documentation — clear, no-surprise reports",
  "Preventive mindset — detect small issues early, not just checklist compliance",
  "Convenient scheduling and fleet group appointments",
];

export default function Page() {
  return (
    <main>
      <section
        className="relative isolate flex h-[400px] items-center justify-center overflow-hidden bg-blue text-center"
        style={{ backgroundImage: `url(${HERO_IMAGE})`, backgroundPosition: "center", backgroundSize: "cover" }}
      >
        <div aria-hidden className="absolute inset-0 bg-blue/40" />
        <div className="relative z-10 w-full px-4">
          <div className="mx-auto max-w-3xl text-white">
            <h1 className="text-4xl font-bold sm:text-5xl">Annual Safety Inspections</h1>
            <p className="mt-4 text-lg text-white/90">
              Certified Manitoba inspections for heavy trucks, trailers, and fleet units — ensuring compliance, safety, and reliability year-round.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center justify-center rounded bg-red px-6 py-3 font-semibold text-white transition hover:bg-red/90"
            >
              Book Your Annual Safety Inspection
            </Link>
          </div>
        </div>
      </section>

      <AnimatedSection>
        <section className="bg-white py-16">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mx-auto max-w-3xl text-center text-blue">
              <h2 className="text-3xl font-semibold text-red">When Annual Inspections Are Required</h2>
              <p className="mt-6 text-base text-blue/80">
                Under Manitoba’s Vehicle Inspection Program (VIP), all heavy-duty trucks, tractors, and trailers operating on provincial highways must undergo a Safety Inspection Certificate (SIC) annually, or sooner if ownership changes or a commercial unit is imported into the province.
              </p>
              <div className="mt-10 grid gap-8 text-left sm:grid-cols-2">
                <div>
                  <h3 className="text-xl font-semibold text-red">Inspection Frequency &amp; Requirements</h3>
                  <ul className="mt-4 list-disc space-y-3 pl-6 text-blue/80">
                    {INSPECTION_REQUIREMENTS.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-red">Typical Pre-Inspection Triggers</h3>
                  <ul className="mt-4 list-disc space-y-3 pl-6 text-blue/80">
                    {PRE_INSPECTION_TRIGGERS.map((item) => (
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
                <h3 className="text-2xl font-semibold text-red">Common Issues Found During Inspections</h3>
                <ul className="mt-6 list-disc space-y-3 pl-6 text-blue/80">
                  {COMMON_ISSUES.map((issue) => (
                    <li key={issue}>{issue}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded border border-gray bg-white p-6 shadow-sm">
                <h3 className="text-2xl font-semibold text-red">Winter Watch - Manitoba Conditions</h3>
                <ul className="mt-6 list-disc space-y-3 pl-6 text-blue/80">
                  {WINTER_CONCERNS.map((concern) => (
                    <li key={concern}>{concern}</li>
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
                As a licensed Manitoba Vehicle Safety Inspection facility, Reeset Truck &amp; Trailer Ltd. performs detailed inspections according to provincial and federal standards, ensuring your units are fully compliant with the Highway Traffic Act and Manitoba Public Insurance requirements.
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
          headline="Keep your truck compliant and road-ready all year long."
          description="Book your annual safety inspection with Reeset and keep your fleet aligned with Manitoba regulatory requirements."
          buttonLabel="Book Your Annual Safety Inspection"
        />
      </AnimatedSection>
    </main>
  );
}
