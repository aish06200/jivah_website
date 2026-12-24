import { heroMetrics } from "@/lib/data";

function MetricStat({ stat, oneLine = false }: { stat: (typeof heroMetrics)[number]; oneLine?: boolean }) {
  return (
    <>
      <p className="text-[28px] font-semibold leading-none tracking-[-0.02em] text-ink tabular-nums">
        {stat.value}
        {"suffix" in stat && stat.suffix ? (
          <span className="ml-0.5 text-[0.72em] font-semibold">{stat.suffix}</span>
        ) : null}
      </p>
      <p
        className={`mt-2 text-[10px] font-medium uppercase leading-[1.4] tracking-[0.12em] text-ink/65 ${
          oneLine ? "whitespace-nowrap" : "text-balance"
        }`}
      >
        {stat.label.replace("sq ft", "sq\u00a0ft")}
      </p>
    </>
  );
}

export function HeroMetricsSection() {
  return (
    <section aria-label="Company metrics" className="border-y border-line/60 bg-white">
      {/* Phones: an endless banner. Two identical groups, each item padded the same on both sides with a thin divider,
          so the -50% loop joins without a jump. */}
      <div className="hero-metrics-marquee relative overflow-hidden py-5 md:hidden" aria-hidden>
        <div className="hero-metrics-track flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {heroMetrics.map((stat) => (
                <div key={stat.label} className="flex shrink-0 flex-col border-r border-ink/10 px-7">
                  <MetricStat stat={stat} oneLine />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Tablets and small laptops: four centred cells in a row */}
      <div className="site-pad hidden md:block xl:hidden" aria-hidden>
        <div className="grid grid-cols-4">
          {heroMetrics.map((stat, index) => (
            <div
              key={stat.label}
              className={`flex min-w-0 flex-col items-center px-3 py-6 text-center ${index > 0 ? "border-l border-ink/10" : ""}`}
            >
              <MetricStat stat={stat} />
            </div>
          ))}
        </div>
      </div>

      <div className="site-pad hidden py-6 xl:block">
        <dl className="grid grid-cols-4 gap-x-0 gap-y-0">
          {heroMetrics.map((stat, index) => (
            <div
              key={stat.label}
              className={`flex min-w-0 flex-col items-center px-8 text-center lg:px-10 ${
                index > 0 ? "border-l border-ink/12" : ""
              }`}
            >
              <dd className="text-[clamp(1.625rem,2.6vw,2rem)] font-semibold leading-none tracking-[-0.02em] text-ink tabular-nums">
                {stat.value}
                {"suffix" in stat && stat.suffix ? (
                  <span className="ml-0.5 text-[0.72em] font-semibold">{stat.suffix}</span>
                ) : null}
              </dd>
              <dt className="mt-1.5 whitespace-nowrap text-[10px] font-medium uppercase leading-none tracking-[0.12em] text-ink/70 md:text-[11px]">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>

      <dl className="sr-only">
        {heroMetrics.map((stat) => (
          <div key={stat.label}>
            <dt>{stat.label}</dt>
            <dd>
              {stat.value}
              {"suffix" in stat && stat.suffix ? stat.suffix : ""}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
