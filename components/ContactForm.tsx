"use client";

import { useState } from "react";
import { FadeInStagger } from "@/components/Effects";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Network response was not ok");

      setStatus("sent");
      setForm({ name: "", phone: "", email: "", message: "" });
    } catch (err) {
      console.error("Error submitting form:", err);
      setStatus("error");
    }
  }

  return (
    <FadeInStagger>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full rounded border border-gray px-4 py-2 text-blue focus:outline-none focus:ring-2 focus:ring-red"
        />
        <input
          type="tel"
          placeholder="Phone Number"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="w-full rounded border border-gray px-4 py-2 text-blue focus:outline-none focus:ring-2 focus:ring-red"
        />
        <input
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full rounded border border-gray px-4 py-2 text-blue focus:outline-none focus:ring-2 focus:ring-red"
        />
        <textarea
          placeholder="Message"
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full rounded border border-gray px-4 py-2 text-blue focus:outline-none focus:ring-2 focus:ring-red"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded bg-red px-6 py-2 font-semibold text-white hover:bg-green disabled:opacity-60"
        >
          {status === "sending" ? "Sending..." : "Send Message"}
        </button>

        {status === "sent" && (
          <p className="text-green font-medium mt-2">✅ Message sent successfully!</p>
        )}
        {status === "error" && (
          <p className="text-red font-medium mt-2">
            ❌ Something went wrong. Please try again later.
          </p>
        )}
      </form>
    </FadeInStagger>
  );
}
