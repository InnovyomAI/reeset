import Link from "next/link";
import { AnimatedSection } from "@/components/AnimatedSection";
import { CTAContactBand } from "@/components/CTAContactBand";

const HERO_IMAGE = "/gallery/truck-repair-workshop.jpg";
const INSPECTION_ITEMS: string[] = [
  "Visual & mechanical inspection every 50,000-80,000 km, or semi-annually",
  "Alignment after any suspension repair or heavy load route",
  "Inspect early if handling issues, uneven tire wear, or steering play",
];
const EARLY_INSPECTION_TRIGGERS: string[] = [
  "After heavy load runs or off-road excursions",
  "After winter season (corrosion from salt, ice, and moisture)",
  "When drivers report wandering, vibration, or unstable steering",
];
const COMMON_ISSUES: string[] = [
  "Worn bushings, control arms, or spring hangers",
  "Sagging or cracked leaf or air springs",
  "Misaligned axle beams or walking beams",
  "Loose or worn tie rods, kingpins, or linkage",
  "Steering gear backlash, worn idler arms, or boxes",
];
const WINTER_CONCERNS: string[] = [
  "Corrosion and rust from road salt and moisture",
  "Ice accumulation freezing joints or pivots",
  "Stress from uneven traction on icy roads",
  "Cracked or brittle bushings in extreme cold",
  "Misalignment from frost heave, potholes, or frozen terrain",
];
const PREVENTIVE_TIPS: string[] = [
  "Lubricate joints, pivots, and bushings before winter",
  "Replace worn bushings early",
  "Apply anti-corrosion sprays to exposed parts",
  "Check alignment post-winter or after rough roads",
  "Inspect and drain air suspension systems to prevent freezing",
];
const PROCESS_TASKS: string[] = [
  "Visual and mechanical inspection of springs, shackles, hangers, and beams",
  "Measurement of ride height, suspension angles, and clearances",
  "Steering diagnostics: tie rods, kingpins, idlers, lash, backlash",
  "Rebuild/replacement using heavy-duty OEM components",
  "Alignment tuning and cold-weather load simulation",
  "Post-repair test drive under load and varied road conditions",
];
const REASONS: string[] = [
  "Experience with leaf, walking-beam, and air suspensions under Canadian winters",
  "Transparent inspections — customers see before repairs",
  "Preventive approach reducing alignment-related tire wear",
  "Local Manitoba expertise — understanding temperature, road, and load stresses",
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
          <div className="mx-auto max-w-4xl text-white">
            <h1 className="text-4xl font-bold sm:text-5xl">Suspension &amp; Steering Services</h1>
            <p className="mt-4 text-lg text-white/90">
              Comprehensive inspection, alignment, and repair for leaf, air, walking beam suspensions and heavy-duty steering systems.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center justify-center rounded bg-red px-6 py-3 font-semibold text-white transition hover:bg-red/90"
            >
              Book a Suspension / Steering Check
            </Link>
          </div>
        </div>
      </section>

      <AnimatedSection>
        <section className="bg-white py-16">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mx-auto max-w-3xl text-center text-blue">
              <h2 className="text-3xl font-semibold text-red">When Suspension &amp; Steering Service Matters</h2>
              <p className="mt-6 text-base text-blue/80">
                The suspension and steering system is critical to vehicle stability, smooth ride, and tire life. Heavy trucks endure tremendous forces, road vibration, loads, and Manitoba’s harsh roads, snow, and freeze-thaw cycles — all of which accelerate wear on suspension components and steering linkages.
              </p>
              <ul className="mt-8 list-disc space-y-3 pl-6 text-left text-blue/80">
                {INSPECTION_ITEMS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
                <li>
                  When to inspect early:
                  <ul className="mt-3 list-disc space-y-2 pl-6">
                    {EARLY_INSPECTION_TRIGGERS.map((trigger) => (
                      <li key={trigger}>{trigger}</li>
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
                At Reeset Truck &amp; Trailer, our team combines precision machine work with field-tested diagnostics to maintain suspension and steering in rigorous climates.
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
          headline="Ready to stabilize your ride and extend component life?"
          description="Schedule a suspension and steering assessment so your fleet handles Manitoba roads with confidence."
          buttonLabel="Book a Suspension & Steering Check"
        />
      </AnimatedSection>
    </main>
  );
}
