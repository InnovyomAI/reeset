export type Service = {
  slug: string;
  title: string;
  excerpt: string;
  heroImage: string;
  heroEyebrow?: string;
  cta?: string;
  sections?: {
    heading: string;
    body: string[];
    image?: string;
    imageAlt?: string;
    imageRight?: boolean;
  }[];
  faqs?: {
    q: string;
    a: string;
  }[];
  bullets: string[];
};

export type Brand = {
  slug: string;
  name: string;
  logo: string;
  heroImage: string;
  blurb: string;
};

export const SERVICES: Service[] = [
  {
    slug: "engine-repair",
    title: "Engine Repair & Overhaul",
    excerpt: "Complete diagnostics and overhaul for heavy-duty diesel engines.",
    heroImage: "/gallery/reeset-garage-topview.jpg",
    heroEyebrow: "Heavy-Duty Powertrains",
    cta: "Schedule an Engine Assessment",
    sections: [
      {
        heading: "Diagnostic Deep Dive",
        body: [
          "We start every engine repair with advanced computer diagnostics and hands-on inspection to pinpoint issues fast.",
          "From coolant leaks to injector failures, our team documents every finding so you know exactly what needs attention.",
        ],
        image: "/gallery/placeholder-2.jpg",
        imageAlt: "Technician running engine diagnostics",
      },
      {
        heading: "In-Shop Overhauls",
        body: [
          "Full in-frame and out-of-frame rebuilds are completed with OEM-spec torque procedures and component traceability.",
          "We coordinate machining, cleaning, and reassembly to return your unit to service-ready condition quickly.",
        ],
        image: "/gallery/placeholder-3.jpg",
        imageAlt: "Engine components laid out on workbench",
        imageRight: true,
      },
      {
        heading: "Break-In & Verification",
        body: [
          "Before hand-off, every engine goes through fluid checks, road tests, and post-service scan reports.",
          "You receive a break-in plan and maintenance schedule tailored to your duty cycle.",
        ],
        image: "/gallery/placeholder-4.jpg",
        imageAlt: "Truck undergoing final inspection",
      },
    ],
    faqs: [
      {
        q: "How long does an overhaul usually take?",
        a: "Standard in-frame overhauls average 7-10 business days depending on parts availability and machining requirements.",
      },
      {
        q: "Do you offer warranty coverage?",
        a: "Yes, complete engine rebuilds include a 12-month/100,000 km craftsmanship warranty with extended options on request.",
      },
      {
        q: "Can you service fleet units on-site?",
        a: "Our mobile team handles inspections and minor repairs; major overhauls are completed in-shop for quality control.",
      },
    ],
    bullets: [
      "Computer diagnostics",
      "In-frame & out-of-frame overhauls",
      "Cooling & fuel systems",
    ],
  },
  {
    slug: "aftertreatment",
    title: "Aftertreatment & Emissions",
    excerpt: "DPF, DEF, SCR systems serviced for performance and compliance.",
    heroImage: "/gallery/aftertreatment-systems.jpg",
    bullets: ["DPF clean/regens", "DEF dosing & sensors", "SCR troubleshooting"],
  },
  {
    slug: "transmission",
    title: "Transmission Services",
    excerpt: "Manual/auto transmissions serviced and rebuilt.",
    heroImage: "/gallery/transmission-repair.jpg",
    bullets: ["Clutches & flywheels", "Seals & bearings", "Calibrations"],
  },
  {
    slug: "brake-systems",
    title: "Brake Systems",
    excerpt: "Air & hydraulic brake inspection and repair.",
    heroImage: "/gallery/truck-repair-workshop.jpg",
    bullets: ["Air lines & valves", "Drums/rotors/pads", "ABS diagnostics"],
  },
  {
    slug: "electrical",
    title: "Electrical & Lighting",
    excerpt: "Wiring, starters, alternators, lighting and more.",
    heroImage: "/gallery/electrical-systems.jpg",
    bullets: ["Harness & connectors", "Charging systems", "LED retrofits"],
  },
  {
    slug: "suspension-steering",
    title: "Suspension & Steering",
    excerpt: "Ride, stability, and alignment issues resolved.",
    heroImage: "/gallery/truck-repair-workshop.jpg",
    bullets: [
      "Shocks, bushings, airbags",
      "Tie rods & boxes",
      "Axle alignment (referral if needed)",
    ],
  },
  {
    slug: "diagnostics-pmi",
    title: "Diagnostics & Preventive Maintenance",
    excerpt: "Keep downtime low with scheduled service.",
    heroImage: "/gallery/engine-repair-station.jpg",
    bullets: ["Full inspections", "Fluids & filters", "Service schedules"],
  },
  {
    slug: "mobile-roadside",
    title: "Mobile / Roadside Assistance",
    excerpt: "Field repair support when you can’t make the shop.",
    heroImage: "/gallery/reeset-parking-yard-1.jpg",
    bullets: ["Jump starts & air leaks", "Minor repairs on-site", "Tow coordination"],
  },
  {
    slug: "annual-safety-inspections",
    title: "Annual Safety Inspections",
    excerpt: "Certified annual inspections to keep your truck compliant with Manitoba and Canadian safety standards.",
    heroImage: "/gallery/safetyinspection.jpg",
    heroEyebrow: "Compliance & Peace of Mind",
    cta: "Book an Inspection",
    sections: [
      {
        heading: "Certified Service Technicians",
        body: [
          "Our licensed inspectors complete full commercial vehicle safety exams that meet Manitoba and Canadian transport regulations.",
          "We document every inspection item, torque check, and measurement so you have a clear record for audits and roadside checks.",
        ],
        image: "/gallery/inspection-technician.jpg",
        imageAlt: "Technician performing a truck safety inspection",
      },
      {
        heading: "Actionable Inspection Reports",
        body: [
          "You receive a detailed report with pass/fail notes, photos, and prioritized repair recommendations to plan maintenance effectively.",
          "If repairs are required, our shop can schedule the work immediately or coordinate with your in-house maintenance team.",
        ],
        image: "/gallery/inspection-report.jpg",
        imageAlt: "Inspector reviewing a vehicle report with a driver",
        imageRight: true,
      },
      {
        heading: "Fleet Scheduling Support",
        body: [
          "We track inspection anniversaries for single units and fleets, helping you stay ahead of regulatory deadlines.",
          "Mobile pre-inspection checklists and flexible booking windows minimize downtime for over-the-road units.",
        ],
        image: "/gallery/fleet-coordination.jpg",
        imageAlt: "Fleet manager coordinating maintenance schedules",
      },
    ],
    faqs: [
      {
        q: "How long does an annual safety inspection take?",
        a: "A standard inspection typically takes 90 minutes per power unit, depending on vehicle condition and access to inspection points.",
      },
      {
        q: "Do you provide inspection stickers and documentation?",
        a: "Yes, once a unit passes, we issue the complete documentation package and compliance stickers required for Manitoba commercial vehicles.",
      },
      {
        q: "Can you handle inspections for entire fleets?",
        a: "We support fleet programs with staggered scheduling, on-site pre-checks, and consolidated reporting tailored to your compliance team.",
      },
    ],
    bullets: [
      "Full commercial vehicle safety checklist",
      "Compliance documentation and stickers",
      "Repair coordination and scheduling support",
    ],
  },
];

export const BRANDS: Brand[] = [
  {
    slug: "freightliner",
    name: "Freightliner",
    logo: "/public-not-required/freightliner.png",
    heroImage: "/gallery/freightliner.jpg",
    blurb: "Service and maintenance for Freightliner highway tractors and vocational units.",
  },
  {
    slug: "kenworth",
    name: "Kenworth",
    logo: "/public-not-required/kenworth.png",
    heroImage: "/gallery/kenworth.jpg",
    blurb: "Kenworth powertrain, chassis, and electrical diagnostics.",
  },
  {
    slug: "peterbilt",
    name: "Peterbilt",
    logo: "/public-not-required/peterbilt.png",
    heroImage: "/gallery/peterbilt.jpg",
    blurb: "Peterbilt repair and maintenance solutions for fleets and owner-operators.",
  },
  {
    slug: "volvo",
    name: "Volvo",
    logo: "/public-not-required/volvo.png",
    heroImage: "/gallery/volvo.jpg",
    blurb: "Volvo engine, aftertreatment, and electronics expertise.",
  },
  {
    slug: "western-star",
    name: "Western Star",
    logo: "/public-not-required/western-star.png",
    heroImage: "/gallery/westernstar.jpg",
    blurb: "Western Star diagnostics, brakes, and chassis service.",
  },
  {
    slug: "mack",
    name: "Mack",
    logo: "/public-not-required/mack.png",
    heroImage: "/gallery/mack.jpg",
    blurb: "Mack powertrain, emissions, and preventive maintenance.",
  },
  {
    slug: "international",
    name: "International",
    logo: "/public-not-required/international.png",
    heroImage: "/gallery/international.jpg",
    blurb: "International trucks—engine, electrical, and driveline.",
  },
  
];
