import ContactForm from "./components/ContactForm";

const logos = [
  "Braintree Goods",
  "Nimbus Outdoors",
  "QuoteSuite",
  "Glow Atelier",
  "FleetFlow",
  "Urban Pulse"
];

const painPoints = [
  {
    title: "Spend up. Returns flat.",
    body: "If your CPA keeps climbing while ROAS stalls, the issue isn't your offer—it's campaign accountability." 
  },
  {
    title: "Agency smoke & mirrors",
    body: "Dashboards full of vanity metrics don't translate to revenue. We tie every optimization to dollars in the bank." 
  },
  {
    title: "In-house team stretched thin",
    body: "Strategy, creative, landing pages, attribution—when any piece lags, so does growth. We plug the gaps fast." 
  }
];

const proofPoints = [
  {
    stat: "4.8x",
    label: "average blended ROAS for eCommerce partners"
  },
  { stat: "$12.6M", label: "new revenue driven in the last 12 months" },
  { stat: "31%", label: "average reduction in wasted spend within 90 days" }
];

const caseStudies = [
  {
    brand: "Nimbus Outdoors",
    result: "+212% revenue in 6 months",
    spend: "Scaled ad spend from $28k to $61k while dropping CPA 37%",
    strategy: "Full-funnel Meta + Google mix with creative sprints, segmented remarketing, and server-side attribution."
  },
  {
    brand: "Glow Atelier",
    result: "3.9x ROAS sustained",
    spend: "Turned a stagnant retargeting program into a profitable acquisition engine",
    strategy: "High-velocity UGC testing, TikTok Spark Ads, and sequential landing page experiments for fastest path to checkout."
  },
  {
    brand: "FleetFlow",
    result: "$480k pipeline in 45 days",
    spend: "B2B SaaS paid social + search",
    strategy: "Offer repositioning, pain-point messaging, and an email nurture sequence built for decision velocity."
  }
];

const process = [
  {
    step: "01",
    title: "Win/Loss Revenue Audit",
    detail:
      "We rebuild your funnel using platform data, GA4, and first-party signals to expose leaks and underperforming segments. You'll know exactly where dollars go dark."
  },
  {
    step: "02",
    title: "Forecast & Roadmap",
    detail:
      "We model growth scenarios, plug spend into the highest-yield plays, and align on the KPIs that trigger scale—or pause."
  },
  {
    step: "03",
    title: "Operator-Led Execution",
    detail:
      "Paid social, search, creative, CRO, analytics—handled by the senior team you meet on day one. Daily optimization. Weekly revenue reviews."
  }
];

const faqs = [
  {
    question: "Who is Adcraze a best fit for?",
    answer:
      "Growing eCommerce brands, SaaS, and service businesses investing $10k-$150k/month in ads who need an operator-led growth partner, not a junior team."
  },
  {
    question: "Do you work performance-based?",
    answer:
      "Yes. We tie a meaningful portion of our fees to hitting jointly agreed revenue or pipeline goals. We only win when you win."
  },
  {
    question: "How fast can we launch?",
    answer:
      "Audit and roadmap are delivered in 7 days. Campaign relaunches start within two weeks with approved creative and landing page adjustments."
  },
  {
    question: "Can you work with our internal team?",
    answer:
      "Absolutely. We slot into existing marketing orgs, provide strategic leadership, build playbooks, and empower your team to execute with us."
  }
];

export default function Page() {
  return (
    <main className="flex flex-col gap-24 pb-24">
      <section className="relative overflow-hidden pb-24 pt-32">
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-16 h-72 w-72 -translate-x-1/2 rounded-full bg-electric/20 blur-3xl" />
          <div className="absolute right-12 top-1/3 h-96 w-96 rounded-full bg-blaze/20 blur-3xl" />
        </div>
        <div className="container-wide grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-electric/40 bg-electric/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.3em] text-electric/85">
              performance-first ad partners
            </span>
            <h1 className="text-4xl font-heading font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Stop paying for impressions. Start scaling on outcomes.
            </h1>
            <p className="max-w-xl text-lg text-white/80">
              Adcraze is the performance agency for brands tired of vanity metrics. We engineer profitable growth across paid social, search, and landing pages—backed by operator-level accountability.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="https://calendly.com/adcraze/growth-session"
                className="inline-flex items-center justify-center rounded-lg bg-electric px-6 py-3 font-heading text-lg font-semibold uppercase tracking-wide text-white shadow-lg shadow-electric/40 transition hover:-translate-y-[1px] hover:shadow-electric/60"
              >
                Book A Strategy Call
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-lg border border-white/20 px-6 py-3 font-heading text-lg font-semibold uppercase tracking-wide text-white/90 transition hover:border-electric hover:text-electric"
              >
                Request Audit
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-6 text-sm text-white/70">
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-electric">92%</span> of clients renew at 6 months
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-electric">45</span> day break clause—stay only if we deliver
              </div>
            </div>
          </div>
          <div className="gradient-border rounded-2xl border border-white/10 bg-white/5 p-8">
            <div className="space-y-6">
              <h2 className="font-heading text-2xl font-semibold text-white">
                What you&apos;ll get in your free Revenue Audit
              </h2>
              <ul className="space-y-4 text-sm text-white/75">
                <li className="flex gap-3">
                  <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-electric" />
                  Spend efficiency report with wasted budget flagged by channel, audience and creative.
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-electric" />
                  Forecasted revenue scenarios for aggressive vs. controlled scale.
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-electric" />
                  Tactical 90-day roadmap covering creative tests, landing page plays, and measurement fixes.
                </li>
              </ul>
              <div className="rounded-lg bg-navy/60 p-5 text-sm text-white/75">
                &ldquo;Adcraze turned our ad budget into a predictable growth lever. We scaled 3x without the burn.&rdquo; — Riley M., COO @ Nimbus Outdoors
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-wide flex flex-col gap-12" aria-label="Logos">
        <p className="text-center text-sm uppercase tracking-[0.35em] text-white/50">
          trusted by revenue teams at
        </p>
        <div className="grid grid-cols-2 gap-6 text-center text-lg font-semibold text-white/60 sm:grid-cols-3 lg:grid-cols-6">
          {logos.map((logo) => (
            <div key={logo} className="rounded-lg border border-white/5 bg-white/5 py-4">
              {logo}
            </div>
          ))}
        </div>
      </section>

      <section className="container-wide section-padding grid gap-12 lg:grid-cols-2 lg:items-start">
        <div className="space-y-6">
          <p className="inline-flex items-center rounded-full border border-blaze/50 bg-blaze/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.4em] text-blaze">
            why teams switch
          </p>
          <h2 className="text-3xl font-heading font-bold text-white sm:text-4xl">
            Wasted spend hurts revenue. We stop the bleeding and build profit.
          </h2>
          <p className="text-white/75">
            Every engagement starts with clarity: where money is wasted, which channels deliver, and what creative actually sells. Then we move fast to ship campaigns aligned with real business outcomes.
          </p>
        </div>
        <div className="grid gap-6">
          {painPoints.map((item) => (
            <div key={item.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-xl font-heading font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm text-white/70">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-wide section-padding grid gap-8 rounded-3xl border border-white/10 bg-white/5 p-8">
        <div className="grid gap-3 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.4em] text-electric/80">Proven performance</span>
          <h2 className="text-3xl font-heading font-bold text-white sm:text-4xl">
            Revenue climbs when every channel is accountable.
          </h2>
          <p className="text-white/75">
            The result: LEADS THAT CLOSE and customers that return. No fluff. No hidden costs.
          </p>
        </div>
        <div className="grid gap-6 rounded-2xl bg-navy/60 p-6 sm:grid-cols-3">
          {proofPoints.map((point) => (
            <div key={point.label} className="rounded-xl border border-white/5 bg-white/5 p-6 text-center">
              <p className="text-4xl font-heading font-bold text-electric">{point.stat}</p>
              <p className="mt-2 text-sm text-white/70">{point.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-wide section-padding grid gap-8">
        <div className="grid gap-2 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.4em] text-electric/80">Case Studies</span>
          <h2 className="text-3xl font-heading font-bold text-white sm:text-4xl">
            Operator-led campaigns with accountable growth.
          </h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {caseStudies.map((item) => (
            <div key={item.brand} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm uppercase tracking-[0.4em] text-white/40">{item.brand}</p>
              <h3 className="mt-3 text-2xl font-heading font-semibold text-white">{item.result}</h3>
              <p className="mt-4 text-sm font-semibold text-white/80">{item.spend}</p>
              <p className="mt-3 text-sm text-white/70">{item.strategy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-wide section-padding grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-6">
          <span className="text-xs font-semibold uppercase tracking-[0.4em] text-electric/80">How we work</span>
          <h2 className="text-3xl font-heading font-bold text-white sm:text-4xl">
            Transparent process. Clear numbers. No surprises.
          </h2>
          <p className="text-white/75">
            You get a senior pod of media buyers, analysts, creative strategists, and CRO specialists. Daily execution, weekly standups, and monthly executive reviews keep your team in the loop.
          </p>
          <a
            href="https://calendly.com/adcraze/growth-session"
            className="inline-flex items-center justify-center rounded-lg bg-blaze px-6 py-3 font-heading text-lg font-semibold uppercase tracking-wide text-white shadow-lg shadow-blaze/40 transition hover:-translate-y-[1px] hover:shadow-blaze/60"
          >
            Grab Your Audit Slot
          </a>
        </div>
        <div className="grid gap-6">
          {process.map((item) => (
            <div key={item.step} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="flex items-center gap-4">
                <span className="text-4xl font-heading font-bold text-electric">{item.step}</span>
                <h3 className="text-xl font-heading font-semibold text-white">{item.title}</h3>
              </div>
              <p className="mt-4 text-sm text-white/70">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-wide section-padding grid gap-12 rounded-3xl border border-white/10 bg-white/5 p-8" id="contact">
        <div className="grid gap-3 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.4em] text-electric/80">Let&apos;s talk results</span>
          <h2 className="text-3xl font-heading font-bold text-white sm:text-4xl">
            Ready for accountable growth? Tell us where you want to scale.
          </h2>
          <p className="text-white/75">
            Share a few details and our lead strategist will send a tailored revenue audit and book your consultation.
          </p>
        </div>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <ContactForm />
          <div className="flex flex-col gap-6 rounded-2xl border border-electric/40 bg-electric/10 p-6">
            <div>
              <h3 className="text-2xl font-heading font-semibold text-white">Prefer to book straight away?</h3>
              <p className="mt-2 text-sm text-white/75">
                Choose a time that works and we&apos;ll meet you prepared with channel insights, growth forecasts, and creative opportunities.
              </p>
            </div>
            <a
              href="https://calendly.com/adcraze/growth-session"
              className="inline-flex items-center justify-center rounded-lg bg-electric px-5 py-3 font-heading text-lg font-semibold uppercase tracking-wide text-white shadow-lg shadow-electric/30 transition hover:-translate-y-[1px] hover:shadow-electric/50"
            >
              Book Consultation
            </a>
            <div className="grid gap-4 text-sm text-white/75">
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="font-heading text-lg text-white">Zero-risk partnership.</p>
                <p className="mt-2">
                  45-day break clause. No long-term lock-ins. If we don&apos;t earn our fees, you walk away.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="font-heading text-lg text-white">Daily performance pulse.</p>
                <p className="mt-2">
                  Live dashboards, proactive loom updates, and weekly executive summaries keep your leadership team informed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-wide section-padding grid gap-8">
        <div className="grid gap-3 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.4em] text-electric/80">FAQs</span>
          <h2 className="text-3xl font-heading font-bold text-white sm:text-4xl">Straight answers before we partner.</h2>
        </div>
        <div className="grid gap-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-white/10 bg-white/5 p-5 text-left"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-heading font-semibold text-white">
                {faq.question}
                <span className="text-electric transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm text-white/75">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="container-wide section-padding">
        <div className="rounded-3xl border border-electric/60 bg-electric/10 px-8 py-12 text-center shadow-lg shadow-electric/30">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-electric/80">Take action</p>
          <h2 className="mt-3 text-3xl font-heading font-bold text-white sm:text-4xl">
            We only win when you win. Let&apos;s build a profitable acquisition machine.
          </h2>
          <p className="mt-4 text-white/75">
            Give us 30 minutes to walk your numbers. You&apos;ll leave with clarity, not a pitch deck.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
            <a
              href="https://calendly.com/adcraze/growth-session"
              className="inline-flex items-center justify-center rounded-lg bg-electric px-6 py-3 font-heading text-lg font-semibold uppercase tracking-wide text-white shadow-lg shadow-electric/40 transition hover:-translate-y-[1px] hover:shadow-electric/60"
            >
              Schedule Call
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-lg border border-white/20 px-6 py-3 font-heading text-lg font-semibold uppercase tracking-wide text-white/90 transition hover:border-electric hover:text-electric"
            >
              Start Audit Request
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
