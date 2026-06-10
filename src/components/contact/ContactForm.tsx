"use client";

import { useState, type FormEvent } from "react";
import Reveal from "@/components/ui/Reveal";

type ContactFormProps = {
  subject?: string;
};

export default function ContactForm({ subject = "General Inquiry" }: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <Reveal>
        <p className="text-lg text-ink/70">
          Thank you. A member of our team will respond within one business day.
        </p>
      </Reveal>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      <Reveal>
        <label className="block">
          <span className="text-xs uppercase tracking-[0.2em] text-ink/40">
            Name
          </span>
          <input
            type="text"
            name="name"
            required
            className="mt-3 w-full border-b border-ink/15 bg-transparent py-3 text-ink outline-none transition-colors focus:border-accent"
          />
        </label>
      </Reveal>

      <Reveal index={1}>
        <label className="block">
          <span className="text-xs uppercase tracking-[0.2em] text-ink/40">
            Email
          </span>
          <input
            type="email"
            name="email"
            required
            className="mt-3 w-full border-b border-ink/15 bg-transparent py-3 text-ink outline-none transition-colors focus:border-accent"
          />
        </label>
      </Reveal>

      <Reveal index={2}>
        <label className="block">
          <span className="text-xs uppercase tracking-[0.2em] text-ink/40">
            Phone
          </span>
          <input
            type="tel"
            name="phone"
            className="mt-3 w-full border-b border-ink/15 bg-transparent py-3 text-ink outline-none transition-colors focus:border-accent"
          />
        </label>
      </Reveal>

      <Reveal index={3}>
        <label className="block">
          <span className="text-xs uppercase tracking-[0.2em] text-ink/40">
            Subject
          </span>
          <select
            name="subject"
            defaultValue={subject}
            className="mt-3 w-full border-b border-ink/15 bg-transparent py-3 text-ink outline-none transition-colors focus:border-accent"
          >
            <option>General Inquiry</option>
            <option>Property Viewing</option>
            <option>Selling a Property</option>
            <option>Advisory</option>
          </select>
        </label>
      </Reveal>

      <Reveal index={4}>
        <label className="block">
          <span className="text-xs uppercase tracking-[0.2em] text-ink/40">
            Message
          </span>
          <textarea
            name="message"
            required
            rows={5}
            className="mt-3 w-full resize-none border-b border-ink/15 bg-transparent py-3 text-ink outline-none transition-colors focus:border-accent"
          />
        </label>
      </Reveal>

      <Reveal index={5}>
        <button
          type="submit"
          className="group inline-flex items-center gap-3 text-sm tracking-wide text-ink"
        >
          <span className="relative pb-0.5">
            Send Message
            <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-100 bg-accent transition-transform duration-500 group-hover:scale-x-75" />
          </span>
          <span className="transition-transform duration-500 group-hover:translate-x-1">
            →
          </span>
        </button>
      </Reveal>
    </form>
  );
}
