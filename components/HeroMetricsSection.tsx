import { heroMetrics } from "@/lib/data";

const METRICS_LOOP = [...heroMetrics, ...heroMetrics] as const;

function MetricStat({
  stat,
  hideFromAssistiveTech,
}: {
  stat: (typeof heroMetrics)[number];
  hideFromAssistiveTech?: boolean;
}) {
  return (
    <div
      className="flex shrink-0 flex-col pr-10 last:pr-0 md:min-w-0 md:pr-0"
      aria-hidden={hideFromAssistiveTech || undefined}
    >
      <p className="text-[clamp(1.625rem,2.6vw,2rem)] font-semibold leading-none tracking-[-0.02em] text-ink tabular-nums">
        {stat.value}
        {"suffix" in stat && stat.suffix ? (
          <span className="ml-0.5 text-[0.72em] font-semibold">{stat.suffix}</span>
        ) : null}
      </p>
      <p className="mt-1.5 whitespace-nowrap text-[10px] font-medium uppercase leading-none tracking-[0.12em] text-ink/70">
        {stat.label}
      </p>
    </div>
  );
}

export function HeroMetricsSection() {
  return (
    <section aria-label="Company metrics" className="border-y border-line/60 bg-white">
      <div
        className="hero-metrics-marquee relative overflow-hidden py-5 md:hidden"
        aria-hidden
      >
        <div className="hero-metrics-track flex w-max items-center gap-10 pl-[clamp(1.5rem,5.5vw,5rem)]">
          {METRICS_LOOP.map((stat, index) => (
            <MetricStat
              key={`${stat.label}-${index}`}
              stat={stat}
              hideFromAssistiveTech={index >= heroMetrics.length}
            />
          ))}
        </div>
      </div>

      <div className="site-pad hidden py-5 md:block md:py-6">
        <dl className="grid grid-cols-3 gap-x-0 gap-y-0">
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
