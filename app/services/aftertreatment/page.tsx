import Link from "next/link";
import { AnimatedSection } from "@/components/AnimatedSection";
import { CTAContactBand } from "@/components/CTAContactBand";

const HERO_IMAGE = "/gallery/aftertreatment-systems.jpg";
const SERVICE_SIGNALS: string[] = [
  "DPF cleaning every 200,000-250,000 km (or sooner for city and short-haul units)",
  "Full emission system inspection every 6 months or 20,000 hours of operation",
  "DEF filter replacement every 300,000 km",
  "Frequent regen cycles or failed regenerations",
  "Loss of power and poor throttle response",
  "\"Check Engine\" or \"Emissions Fault\" alerts",
  "White exhaust smoke or sulfur smell",
];
const COMMON_ISSUES: string[] = [
  "DPF clogging from excessive idling and short hauls",
  "NOx sensor and EGR valve malfunctions",
  "DEF pump and injector failures on Cummins ISX15 and Detroit DD15 engines",
  "SCR catalyst efficiency codes triggered by poor DEF quality",
];
const WINTER_CONCERNS: string[] = [
  "DEF freezing below -11 C causing injector or pump damage",
  "Sensor wiring brittleness in extreme cold leading to false codes",
  "Crystallized exhaust residues restricting flow",
];
const PREVENTIVE_TIPS: string[] = [
  "Park trucks in heated storage during extreme cold",
  "Use DEF certified for ISO 22241-1 standards",
  "Run complete regen cycles before long idle periods",
];
const PROCESS_TASKS: string[] = [
  "On-truck and off-truck DPF cleaning using high-temperature pulse equipment",
  "DEF system flush and line inspections for crystallization",
  "Sensor calibration and ECM reset post-repair",
  "EGR cooler descaling and valve cleaning using OEM-approved methods",
  "Compliance checks against Manitoba Provincial Emission Standards",
];
const REASONS: string[] = [
  "In-depth diagnostics for Cummins, Detroit, PACCAR, and CAT engines",
  "Preventive maintenance programs tailored for Manitoba climate",
  "Skilled technicians trained in modern electronic emission systems",
  "Environment-focused service helping fleets stay compliant and efficient",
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
            <h1 className="text-4xl font-bold text-white sm:text-5xl">Aftertreatment &amp; Emissions Systems</h1>
            <p className="mt-6 text-lg text-white/90">
              DPF, DEF, and EGR maintenance and repair for Cummins, Detroit, PACCAR, and CAT heavy-duty trucks.
            </p>
            <Link
              href="/contact"
              className="mt-10 inline-flex items-center justify-center rounded bg-red px-6 py-3 font-semibold text-white transition hover:bg-red/90"
            >
              Schedule an Emission System Check
            </Link>
          </div>
        </div>
      </section>

      <AnimatedSection>
        <section className="bg-white py-16">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mx-auto max-w-3xl text-center text-blue">
              <h2 className="text-3xl font-semibold text-red">Why Aftertreatment Service Matters</h2>
              <p className="mt-6 text-base text-blue/80">
                Modern diesel engines rely on advanced aftertreatment systems to meet emission standards&mdash;but soot buildup, sensor faults, and DEF quality issues can quickly lead to costly downtime if not serviced regularly.
              </p>
              <ul className="mt-8 list-disc pl-6 text-left">
                {SERVICE_SIGNALS.map((signal) => (
                  <li key={signal} className="mt-2 text-blue/80">
                    {signal}
                  </li>
                ))}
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
            <div className="mx-auto max-w-4xl rounded border border-gray bg-white p-8 shadow-sm text-blue">
              <h2 className="text-center text-3xl font-semibold text-red">How Reeset Handles It</h2>
              <p className="mt-6 text-base text-blue/80">
                At Reeset Truck &amp; Trailer Ltd., our technicians specialize in comprehensive aftertreatment diagnostics for all major heavy-duty engines.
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
          headline="Keep your emission systems clean, efficient, and compliant."
          description="Schedule an aftertreatment inspection and we will coordinate the diagnostics your fleet needs."
          buttonLabel="Book an Inspection Today"
        />
      </AnimatedSection>
    </main>
  );
}
