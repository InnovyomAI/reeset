"use client";

import { FadeIn } from "@/components/Effects";
import Image from "next/image";

const items = [
  {
    title: "Engine Diagnostics",
    desc: "Complete diagnostic checks for semi truck engines.",
    image: "/gallery/engine-diagnostics.jpg",
  },
  {
    title: "Aftertreatment Systems",
    desc: "DPF, DEF, and emissions system maintenance and repair.",
    image: "/gallery/aftertreatment-systems.jpg",
  },
  {
    title: "Transmission Repair",
    desc: "Manual and automatic transmission servicing.",
    image: "/gallery/engine-repair-station.jpg",
  },
  {
    title: "Brake Systems",
    desc: "Air brakes and hydraulic systems inspection and repair.",
    image: "/gallery/truck-tire-repair.jpg",
  },
  {
    title: "Electrical Systems",
    desc: "Wiring, alternators, batteries, and lighting repair.",
    image: "/gallery/electrical-systems.jpg",
  },
  {
    title: "Suspension & Steering",
    desc: "Shock absorbers, axles, and alignment services.",
    image: "/gallery/truck-repair-workshop.jpg",
  },
];

export default function Specializations() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h2 className="mb-8 text-center text-3xl font-bold text-red">Our Specializations</h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item, idx) => (
          <FadeIn key={idx}>
            <div className="rounded border border-gray bg-white p-6 shadow-sm hover:shadow-md">
              <Image
                src={item.image}
                alt={item.title}
                width={600}
                height={400}
                className="mb-4 h-40 w-full rounded object-cover"
              />
              <h3 className="text-xl font-semibold text-blue">{item.title}</h3>
              <p className="mt-2 text-sm text-blue">{item.desc}</p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
