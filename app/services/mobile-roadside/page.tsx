import Link from "next/link";
import { AnimatedSection } from "@/components/AnimatedSection";
import { CTAContactBand } from "@/components/CTAContactBand";

const HERO_IMAGE = "/gallery/fleet-parked-trucks.jpg";
const ROADSIDE_SITUATIONS: string[] = [
  "Air leaks or brake failures",
  "Battery jump-starts and electrical issues",
  "Engine or transmission no-starts",
  "Tire replacements and blowouts",
  "Fuel delivery or priming after running dry",
  "Minor suspension or coupling repairs",
];
const PREVENTIVE_APPROACH: string[] = [
  "Perform pre-trip inspections before every haul",
  "Schedule seasonal checks before long-distance or winter routes",
  "Keep Reeset’s mobile number saved for fast dispatch",
];
const COMMON_CAUSES: string[] = [
  "Loose or damaged air lines",
  "Electrical shorts or dead batteries",
  "Tire punctures from debris or cold-cracked rubber",
  "Frozen fuel or gelled diesel in extreme cold",
  "Faulty alternators or starter motors",
];
const WINTER_RISKS: string[] = [
  "DEF or diesel fuel gelling below -15 C",
  "Air-system freeze-ups causing brake lock or air loss",
  "Battery failures from low voltage in cold cranking",
  "Frozen couplers and valves locking trailer brakes",
  "Reduced traction and visibility during snow and ice",
];
const PREVENTION_TIPS: string[] = [
  "Use winter-blend diesel and anti-gel additives",
  "Drain air tanks daily during sub-zero temperatures",
  "Test battery and alternator before long trips",
  "Carry basic emergency kits and reflective gear",
  "Maintain dispatch communication during remote routes",
];
const PROCESS_TASKS: string[] = [
  "24/7 dispatch and live technician tracking",
  "On-site diagnostics for electrical, brake, and mechanical issues",
  "Tire and wheel service, line repairs, and fluid top-ups",
  "Jump-starts, fuel priming, and DEF delivery",
  "Temporary repairs to reach a safe service facility",
  "Coordination with fleet managers for full incident reporting",
];
const REASONS: string[] = [
  "24/7 coverage across Winnipeg, Steinbach, Portage, and major corridors",
  "Certified heavy-duty technicians with OEM-grade tools",
  "Fast, transparent communication throughout service",
  "Preventive insights — we flag future maintenance issues",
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
            <h1 className="text-4xl font-bold sm:text-5xl">24/7 Mobile &amp; Roadside Assistance</h1>
            <p className="mt-4 text-lg text-white/90">
              Fast, professional on-site truck and trailer repairs anywhere across Manitoba — minimizing downtime and getting you back on the road safely.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center justify-center rounded bg-red px-6 py-3 font-semibold text-white transition hover:bg-red/90"
            >
              Request Roadside Help
            </Link>
          </div>
        </div>
      </section>

      <AnimatedSection>
        <section className="bg-white py-16">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mx-auto max-w-3xl text-center text-blue">
              <h2 className="text-3xl font-semibold text-red">Why Mobile Roadside Service Matters</h2>
              <p className="mt-6 text-base text-blue/80">
                Breakdowns don’t wait for business hours — and in trucking, every hour off the road costs time and money. Whether it’s a flat tire, air-line failure, or electrical fault, prompt roadside service can prevent tow costs and delivery delays.
              </p>
              <div className="mt-10 space-y-8 text-left">
                <div>
                  <h3 className="text-xl font-semibold text-red">Typical Roadside Situations We Handle</h3>
                  <ul className="mt-4 list-disc space-y-3 pl-6 text-blue/80">
                    {ROADSIDE_SITUATIONS.map((situation) => (
                      <li key={situation}>{situation}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-red">Recommended Preventive Approach</h3>
                  <ul className="mt-4 list-disc space-y-3 pl-6 text-blue/80">
                    {PREVENTIVE_APPROACH.map((item) => (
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
                <h3 className="text-2xl font-semibold text-red">Common Roadside Causes</h3>
                <ul className="mt-6 list-disc space-y-3 pl-6 text-blue/80">
                  {COMMON_CAUSES.map((cause) => (
                    <li key={cause}>{cause}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded border border-gray bg-white p-6 shadow-sm">
                <h3 className="text-2xl font-semibold text-red">Winter Watch - Manitoba Conditions</h3>
                <ul className="mt-6 list-disc space-y-3 pl-6 text-blue/80">
                  {WINTER_RISKS.map((risk) => (
                    <li key={risk}>{risk}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-10 rounded border border-gray bg-white p-6 shadow-sm">
              <h3 className="text-2xl font-semibold text-red">Prevention Tips</h3>
              <ul className="mt-6 list-disc space-y-3 pl-6 text-blue/80">
                {PREVENTION_TIPS.map((tip) => (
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
                Reeset Truck &amp; Trailer operates mobile service units across southern Manitoba — equipped for diagnostics and on-site repairs to reduce downtime and towing costs.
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
          headline="Stranded on the road? Help is just a call away."
          description="Request a mobile unit now and get back on schedule with minimal downtime."
          buttonLabel="Request Mobile Assistance"
        />
      </AnimatedSection>
    </main>
  );
}
