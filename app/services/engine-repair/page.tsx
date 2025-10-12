import Link from "next/link";
import { CTAContactBand } from "@/components/CTAContactBand";
import { FadeIn } from "@/components/Effects";
import { AnimatedSection } from "@/components/AnimatedSection";

const HERO_IMAGE = "/gallery/engine-repair-station.jpg";
const SERVICE_INTERVALS: string[] = [
  "In-frame or out-of-frame overhaul every 800,000–1,000,000 km",
  "Minor engine inspections every 25,000–30,000 km",
  "Pre-winter compression and coolant checks below −10 °C",
  "Hard starts, smoke, power loss, or knocking indicate needed service",
];
const COMMON_ISSUES: string[] = [
  "Cylinder head leaks or liner cavitation",
  "Injector failures (Cummins ISX, Detroit DD15)",
  "Turbocharger wear (CAT C15)",
  "Oil pressure imbalance or coolant contamination",
];
const WINTER_CHALLENGES: string[] = [
  "Fuel gelling and injector clogging in sub-zero temps",
  "DEF crystallization and backpressure",
  "Battery drain affecting cold starts",
  "Frozen air compressors causing system errors",
];
const PROCESS_TASKS: string[] = [
  "Electronic diagnostics for Detroit, Cummins, CAT, and PACCAR",
  "In-frame/out-of-frame rebuilds using OEM-spec parts",
  "Precision torque, calibration, and leak-down testing",
  "Cooling, fuel, and EGR system checks compliant with Manitoba standards",
];
const REASONS: string[] = [
  "Expertise across all major heavy-duty powertrains",
  "Transparent diagnostics and reporting",
  "Reliable turnaround times",
  "Preventive maintenance guidance for Manitoba climate",
];

export default function Page() {
  return (
    <main>
      <section className="relative isolate flex min-h-[420px] items-center overflow-hidden bg-blue">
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
        <div aria-hidden className="absolute inset-0 bg-blue/60" />
        <div className="relative w-full py-24">
          <div className="mx-auto max-w-6xl px-4">
            <FadeIn>
              <div className="mx-auto max-w-3xl text-center text-white">
                <h1 className="text-4xl font-bold sm:text-5xl">Engine Repair &amp; Overhaul</h1>
                <p className="mt-6 text-lg text-white/90">
                  Complete diagnostics and rebuilds for Detroit, Cummins, CAT, and PACCAR heavy-duty diesel engines.
                </p>
                <Link
                  href="/contact"
                  className="mt-10 inline-flex items-center justify-center rounded bg-red px-6 py-3 font-semibold text-white transition hover:bg-red/90"
                >
                  Schedule an Engine Assessment
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <AnimatedSection>
        <section className="bg-white py-16">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mx-auto max-w-3xl text-blue">
              <h2 className="text-3xl font-semibold text-red">When &amp; Why Engine Service Matters</h2>
              <p className="mt-6 text-base text-blue/80">
                Keeping a heavy-duty diesel engine healthy is key to uptime and fuel efficiency. Over time, components like injectors, liners, and seals wear down — especially under Manitoba’s long-haul and cold-weather conditions.
              </p>
              <ul className="mt-6 list-disc space-y-3 pl-6 text-blue/80">
                {SERVICE_INTERVALS.map((interval) => (
                  <li key={interval}>{interval}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto max-w-6xl px-4">
            <div className="grid gap-10 md:grid-cols-2">
              <div className="rounded-lg border border-gray bg-white p-8 shadow-sm">
                <h3 className="text-2xl font-semibold text-red">Common Issues We See</h3>
                <ul className="mt-6 list-disc space-y-3 pl-6 text-blue/80">
                  {COMMON_ISSUES.map((issue) => (
                    <li key={issue}>{issue}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg border border-gray bg-white p-8 shadow-sm">
                <h3 className="text-2xl font-semibold text-red">Winter Watch — Manitoba Conditions</h3>
                <ul className="mt-6 list-disc space-y-3 pl-6 text-blue/80">
                  {WINTER_CHALLENGES.map((challenge) => (
                    <li key={challenge}>{challenge}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mx-auto max-w-3xl rounded-lg border border-gray bg-white p-8 shadow-sm">
              <h2 className="text-3xl font-semibold text-red">How Reeset Handles It</h2>
              <p className="mt-6 text-base text-blue/80">
                At Reeset Truck &amp; Trailer Ltd., certified mechanics combine advanced computer diagnostics with real-world heavy-duty experience to keep your engines reliable year-round.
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
            <div className="mx-auto max-w-3xl rounded-lg border border-gray bg-white p-8 shadow-sm">
              <h2 className="text-3xl font-semibold text-red">Why Choose Reeset for Engine Overhauls</h2>
              <ul className="mt-6 list-disc space-y-3 pl-6 text-blue/80">
                {REASONS.map((reason) => (
                  <li key={reason}>{reason}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <CTAContactBand
          headline="Ready to bring your engine back to peak performance?"
          description="Tell us about your unit and schedule a visit — our service advisors will confirm details within one business day."
          buttonLabel="Book an Engine Assessment"
        />
      </AnimatedSection>
    </main>
  );
}
