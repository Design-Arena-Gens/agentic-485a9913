"use client";

import { FormEvent, useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string>("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setStatus("loading");
    setMessage("");

    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => ({ message: "Unable to submit" }));
        throw new Error(errorBody.message || "Unable to submit request.");
      }

      const data = await response.json();
      setStatus("success");
      setMessage(data.message || "Thanks! We'll be in touch shortly.");
      form.reset();
    } catch (error) {
      const fallback = error instanceof Error ? error.message : "Something went wrong.";
      setStatus("error");
      setMessage(fallback);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-4" noValidate>
      <div className="grid gap-2">
        <label htmlFor="name" className="text-sm font-semibold tracking-wide uppercase text-electric/90">
          Name
        </label>
        <input
          id="name"
          name="name"
          required
          placeholder="Jane Smith"
          className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/60"
        />
      </div>
      <div className="grid gap-2">
        <label htmlFor="email" className="text-sm font-semibold tracking-wide uppercase text-electric/90">
          Work Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="you@brand.com"
          className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/60"
        />
      </div>
      <div className="grid gap-2">
        <label htmlFor="company" className="text-sm font-semibold tracking-wide uppercase text-electric/90">
          Company
        </label>
        <input
          id="company"
          name="company"
          required
          placeholder="Brand name"
          className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/60"
        />
      </div>
      <div className="grid gap-2">
        <label htmlFor="monthlyAdSpend" className="text-sm font-semibold tracking-wide uppercase text-electric/90">
          Monthly Ad Spend
        </label>
        <select
          id="monthlyAdSpend"
          name="monthlyAdSpend"
          required
          className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/60"
        >
          <option value="" className="text-navy">
            Select range
          </option>
          <option value="under-10k" className="text-navy">
            Under $10k
          </option>
          <option value="10k-25k" className="text-navy">
            $10k - $25k
          </option>
          <option value="25k-50k" className="text-navy">
            $25k - $50k
          </option>
          <option value="50k-plus" className="text-navy">
            $50k+
          </option>
        </select>
      </div>
      <div className="grid gap-2">
        <label htmlFor="goal" className="text-sm font-semibold tracking-wide uppercase text-electric/90">
          Biggest Growth Goal Right Now
        </label>
        <textarea
          id="goal"
          name="goal"
          required
          rows={3}
          placeholder="Cut CPA by 30%, scale ROAS to 4.0, launch new product, etc."
          className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/60"
        />
      </div>
      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-2 inline-flex items-center justify-center rounded-lg bg-electric px-5 py-3 font-heading text-lg font-semibold uppercase tracking-wide text-white shadow-lg shadow-electric/30 transition hover:shadow-electric/50 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "loading" ? "Sending..." : "Request a Revenue Audit"}
      </button>
      {status === "success" && (
        <p className="rounded-md border border-electric/50 bg-electric/10 px-4 py-3 text-sm text-electric/90">{message}</p>
      )}
      {status === "error" && (
        <p className="rounded-md border border-blaze/50 bg-blaze/10 px-4 py-3 text-sm text-blaze">{message}</p>
      )}
    </form>
  );
}
