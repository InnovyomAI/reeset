"use client";

import Image from "next/image";
import { FadeIn } from "@/components/Effects";
import Link from "next/link";

const items = [
  {
    title: "Engine Diagnostics",
    desc: "Complete diagnostic checks for semi-truck engines to identify issues early and keep your fleet running smoothly.",
    image: "/gallery/engine-diagnostics.jpg",
  },
  {
    title: "Aftertreatment Systems",
    desc: "DPF, DEF, and emissions system maintenance and repair to meet modern environmental standards.",
    image: "/gallery/aftertreatment-systems.jpg",
  },
  {
    title: "Transmission Repair",
    desc: "Manual and automatic transmission servicing to ensure smooth shifting and maximum performance.",
    image: "/gallery/engine-repair-station.jpg",
  },
  {
    title: "Brake Systems",
    desc: "Inspection and repair of air brakes and hydraulic systems for reliable, safe braking performance.",
    image: "/gallery/truck-tire-repair.jpg",
  },
  {
    title: "Electrical Systems",
    desc: "Complete electrical diagnostics including wiring, alternators, batteries, and lighting systems.",
    image: "/gallery/electrical-systems.jpg",
  },
  {
    title: "Suspension & Steering",
    desc: "Alignment, axle, and suspension services to keep your trucks stable and road-ready.",
    image: "/gallery/truck-repair-workshop.jpg",
  },
];

export default function AboutUs() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      {/* Page Heading */}
      <FadeIn>
        <h1 className="text-center text-4xl font-bold text-red mb-6">About Us</h1>
        <p className="mx-auto max-w-3xl text-center text-blue text-base leading-relaxed mb-4">
          At <strong>Reeset Truck & Trailer Ltd.</strong>, we take pride in being one of Manitoba’s trusted
          names in truck and trailer maintenance. With years of hands-on experience and certified
          technicians, we provide dependable, transparent, and efficient repair solutions to keep
          your business on the move.
        </p>
        <p className="mx-auto max-w-3xl text-center text-blue text-base leading-relaxed mb-12">
          Our mission is simple — to deliver quality workmanship and honest service every time.
          Whether you manage a fleet or drive your own truck, we’re here to ensure every vehicle we
          service meets the highest safety and performance standards.
        </p>
      </FadeIn>

      {/* Our Specializations */}
      <FadeIn>
        <h2 className="text-center text-3xl font-semibold text-red mb-8">Our Specializations</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-gray bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
            >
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
          ))}
        </div>
      </FadeIn>

      {/* CTA Band */}
      <FadeIn>
        <div className="mt-16 text-center">
          <p className="text-blue text-lg mb-4">Ready to schedule your next service?</p>
          <Link
            href="/contact"
            className="inline-block rounded bg-red px-6 py-3 text-white font-semibold hover:bg-red/90 transition-colors"
          >
            Contact Us Today
          </Link>
        </div>
      </FadeIn>
    </section>
  );
}
