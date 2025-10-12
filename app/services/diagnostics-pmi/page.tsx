import Link from "next/link";
import { AnimatedSection } from "@/components/AnimatedSection";
import { CTAContactBand } from "@/components/CTAContactBand";

const HERO_IMAGE = "/gallery/engine-diagnostics.jpg";
const SERVICE_INTERVALS: string[] = [
  "Full diagnostics every 60,000-100,000 km or annually",
  "Preventive maintenance checks every 25,000-50,000 km (oil, filters, fluids, belts)",
  "Immediate diagnostics if warning lights, fuel economy drops, or abnormal behavior occur",
];
const SERVICE_GOALS: string[] = [
  "Identify sensor drift, error codes, or electronic faults early",
  "Monitor systems like engine, transmission, emissions, brakes, electrical",
  "Extend component life through scheduled maintenance",
];
const COMMON_ISSUES: string[] = [
  "Fault codes in ECM/TCM from degraded sensors",
  "Intermittent or hard to replicate electrical faults",
  "Sensor misreads due to corrosion or poor grounding",
  "Missed maintenance stressing components (belts, filters)",
  "Fluid contamination or degradation",
];
const WINTER_CHALLENGES: string[] = [
  "Sensors or wiring malfunction from ice or freeze cycles",
  "Voltage drop interfering with diagnostics or module data",
  "Salt corrosion on connectors and terminals",
  "Delayed fault detection as modules enter safe mode",
];
const PREVENTIVE_TIPS: string[] = [
  "Run full diagnostic scans before and after winter",
  "Apply dielectric grease on exposed connectors",
  "Follow tighter maintenance intervals in sub-zero conditions",
  "Keep diagnostic logs to track system performance over time",
];
const PROCESS_TASKS: string[] = [
  "Full ECU/TCM diagnostics with OEM-grade scanners",
  "Live data monitoring, freeze frame analysis, and code interpretation",
  "Scheduled PM checks for oil, filters, fluids, seals, and belts",
  "Comparative trend analysis using historical data",
  "Pre-winter inspections focused on electronics, wiring, and batteries",
];
const REASONS: string[] = [
  "Comprehensive full-vehicle diagnostic coverage",
  "Preventive mindset to avoid costly downtime",
  "Local expertise for Manitoba cold, salt, and frost conditions",
  "Clear, documented diagnostic reports for every check",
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
            <h1 className="text-4xl font-bold sm:text-5xl">Diagnostics &amp; Preventive Maintenance</h1>
            <p className="mt-4 text-lg text-white/90">
              Proactive systems checks, diagnostics, and maintenance programs to reduce downtime and extend engine life.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center justify-center rounded bg-red px-6 py-3 font-semibold text-white transition hover:bg-red/90"
            >
              Book a Diagnostic/PM Appointment
            </Link>
          </div>
        </div>
      </section>

      <AnimatedSection>
        <section className="bg-white py-16">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mx-auto max-w-3xl text-center text-blue">
              <h2 className="text-3xl font-semibold text-red">When Diagnostics &amp; PM Matter</h2>
              <p className="mt-6 text-base text-blue/80">
                Modern heavy trucks have complex electronic systems, sensors, and mechanical parts that degrade gradually. Regular diagnostics help catch small issues before they escalate, while a preventive maintenance schedule keeps critical systems in check.
              </p>
              <div className="mt-10 grid gap-8 text-left sm:grid-cols-2">
                <div>
                  <h3 className="text-xl font-semibold text-red">Suggested Intervals &amp; Triggers</h3>
                  <ul className="mt-4 list-disc space-y-3 pl-6 text-blue/80">
                    {SERVICE_INTERVALS.map((interval) => (
                      <li key={interval}>{interval}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-red">Key Goals of Diagnostics &amp; PM</h3>
                  <ul className="mt-4 list-disc space-y-3 pl-6 text-blue/80">
                    {SERVICE_GOALS.map((goal) => (
                      <li key={goal}>{goal}</li>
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
                At Reeset, diagnostics and preventive maintenance are integrated, not optional. We use certified tools and proven protocols to keep your trucks healthy.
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
          headline="Stay ahead of issues."
          description="Plan a diagnostics and preventive maintenance session so your fleet runs reliably across every season."
          buttonLabel="Schedule a Diagnostics / PM Session"
        />
      </AnimatedSection>
    </main>
  );
}
