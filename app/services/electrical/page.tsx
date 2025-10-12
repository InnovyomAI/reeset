import Link from "next/link";
import { AnimatedSection } from "@/components/AnimatedSection";
import { CTAContactBand } from "@/components/CTAContactBand";

const HERO_IMAGE = "/gallery/electrical-systems.jpg";
const INTERVALS_AND_TRIGGERS: string[] = [
  "Full electrical inspection every 100,000-150,000 km, or annually",
  "At each PM visit, inspect battery health, grounds, harness integrity",
  "Inspect early if flickering lights, erratic cluster behavior, or starting issues",
];
const DIAGNOSTIC_INDICATORS: string[] = [
  "Dim or flickering lights",
  "Difficulty starting or weak cranking",
  "Warning lights (battery, ABS, check-engine)",
  "Intermittent or phantom electrical faults",
];
const COMMON_ISSUES: string[] = [
  "Weak or failing batteries (age or sulfation)",
  "Alternator or voltage regulator failures",
  "Corroded or loose battery/ground connections",
  "Damaged or chafed wiring harnesses",
  "Blown fuses or failed relays",
  "Faulty power distribution modules (PDMs)",
  "Sensor or module malfunction from poor grounding",
];
const WINTER_CHALLENGES: string[] = [
  "Battery capacity loss in cold (reduced CCA)",
  "Moisture freezing inside connectors or harnesses",
  "Corrosion acceleration from road salt or spray",
  "Voltage drops causing weak starts",
  "Insulation stiffening leading to intermittent faults",
];
const PREVENTIVE_TIPS: string[] = [
  "Use batteries rated for high CCA",
  "Clean and seal terminals, inspect grounds",
  "Secure wiring and avoid contact with heat sources",
  "Apply dielectric grease on moisture-exposed connectors",
  "Verify charging voltage (13.5-14.7 V under load)",
];
const PROCESS_TASKS: string[] = [
  "Load and voltage testing for batteries and alternators",
  "Full wiring harness inspection for shorts or opens",
  "Verification and strengthening of ground points",
  "Fuse, relay, and PDM diagnostics or replacement",
  "System-level testing of ABS, ECU, and auxiliary systems",
  "Post-repair validation under temperature and load",
];
const REASONS: string[] = [
  "Skilled with both legacy 12V and modern multiplexed systems",
  "Transparent diagnostics with full reporting",
  "Preventive service focus to avoid downtime",
  "Local expertise — Manitoba cold, salt, and terrain conditions",
];

export default function Page() {
  return (
    <main>
      <section
        className="relative isolate flex h-[400px] items-center justify-center overflow-hidden bg-blue text-center"
        style={{ backgroundImage: `url(${HERO_IMAGE})`, backgroundSize: "cover", backgroundPosition: "center" }}
      >
        <div aria-hidden className="absolute inset-0 bg-blue/40" />
        <div className="relative z-10 w-full px-4">
          <div className="mx-auto max-w-3xl text-white">
            <h1 className="text-4xl font-bold sm:text-5xl">Electrical Systems Diagnostics &amp; Repair</h1>
            <p className="mt-4 text-lg text-white/90">
              Battery, alternator, wiring, and power distribution service for modern heavy-duty trucks.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center justify-center rounded bg-red px-6 py-3 font-semibold text-white transition hover:bg-red/90"
            >
              Schedule an Electrical Check
            </Link>
          </div>
        </div>
      </section>

      <AnimatedSection>
        <section className="bg-white py-16">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mx-auto max-w-3xl text-center text-blue">
              <h2 className="text-3xl font-semibold text-red">When Electrical Service Matters</h2>
              <p className="mt-6 text-base text-blue/80">
                Your electrical system powers everything from engine control modules and lighting to ABS, sensors, climate control, and telematics. Failures can result in downtime, safety hazards, and diagnostic complexity.
              </p>
              <div className="mt-10 grid gap-8 text-left sm:grid-cols-2">
                <div>
                  <h3 className="text-xl font-semibold text-red">Intervals &amp; Triggers</h3>
                  <ul className="mt-4 list-disc space-y-3 pl-6 text-blue/80">
                    {INTERVALS_AND_TRIGGERS.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-red">Indicators It’s Time for a Diagnostic Check</h3>
                  <ul className="mt-4 list-disc space-y-3 pl-6 text-blue/80">
                    {DIAGNOSTIC_INDICATORS.map((indicator) => (
                      <li key={indicator}>{indicator}</li>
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
                <h3 className="text-2xl font-semibold text-red">Winter Watch — Manitoba Conditions</h3>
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
                At Reeset Truck &amp; Trailer, we bring advanced diagnostics and field experience to keep your electrical system robust even through Manitoba’s harshest seasons.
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
          headline="Don’t let electrical glitches slow you down."
          description="Schedule a diagnostic electrical inspection and keep your fleet powered through every season."
          buttonLabel="Book an Electrical System Check"
        />
      </AnimatedSection>
    </main>
  );
}
