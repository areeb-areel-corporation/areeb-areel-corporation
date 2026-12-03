import { ArrowUpRight, CalendarDays, Droplets, Fuel } from "lucide-react";
import { connection } from "next/server";
import { z } from "zod";

const timeZone = "Asia/Karachi";
const dateFormatter = new Intl.DateTimeFormat("en-PK", { dateStyle: "long", timeZone });
const dateKeyFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});
const priceFormatter = new Intl.NumberFormat("en-PK", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const priceAdjustment = 2;

const products = [
  { key: "petrol", name: "Petrol", grade: "Motor Spirit (MS)", icon: Fuel },
  { key: "diesel", name: "High-Speed Diesel", grade: "HSD", icon: Droplets },
] as const;

const fuelDay = z.object({
  effective_date: z.iso.date(),
  products: z.record(z.string(), z.unknown()),
});
const feed = z.object({
  day: fuelDay,
  previous: z.unknown().optional(),
  unsettled: z.record(z.string(), z.unknown()).optional(),
});
const priceRecord = z.object({
  source: z.literal("ogra"),
  pump_price: z.number().positive().max(9999),
});

const snapshot = {
  effectiveDate: "2026-12-03",
  petrol: 312,
  diesel: 340,
  sourceUrl: "https://ogra.org.pk/download/18843?lang=en",
  isSnapshot: true,
};

async function getRates(today: string) {
  try {
    const response = await fetch("https://eklitre.pk/v2/latest", {
      headers: { Accept: "application/json" },
      next: { revalidate: 1800 },
      signal: AbortSignal.timeout(4500),
    });
    if (!response.ok) throw new Error("Fuel feed unavailable");

    const { day, previous, unsettled } = feed.parse(await response.json());
    // A notice for tomorrow may appear before it takes effect in Pakistan.
    const effectiveDay = day.effective_date <= today ? day : fuelDay.parse(previous);
    if (effectiveDay.effective_date > today) throw new Error("No effective fuel notice");

    const readPrice = (key: "petrol" | "diesel") => {
      if (unsettled && Object.hasOwn(unsettled, key)) return null;
      const result = priceRecord.safeParse(effectiveDay.products[key]);
      return result.success ? result.data.pump_price : null;
    };

    return {
      effectiveDate: effectiveDay.effective_date,
      petrol: readPrice("petrol"),
      diesel: readPrice("diesel"),
      sourceUrl: `https://eklitre.pk/day/${effectiveDay.effective_date}/`,
      isSnapshot: false,
    };
  } catch {
    return snapshot.effectiveDate <= today ? snapshot : null;
  }
}

export default async function FuelPriceBoard() {
  await connection();
  const now = new Date();
  const today = dateKeyFormatter.format(now);
  const rates = await getRates(today);

  return (
    <section aria-labelledby="fuel-prices-heading" className="space-y-4 pt-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 border-t border-[#D4AF37]/25 pt-5">
        <h3 id="fuel-prices-heading" className="text-xl font-bold text-white">
          Petrol &amp; diesel prices
        </h3>
        <div className="inline-flex items-center gap-2 text-sm text-zinc-300">
          <CalendarDays aria-hidden="true" className="size-4 text-[#D4AF37]" />
          <time dateTime={today}>{dateFormatter.format(now)}</time>
          <span className="text-zinc-400">PKT</span>
        </div>
      </div>

      <dl className="grid grid-cols-1 gap-3 min-[380px]:grid-cols-2">
        {products.map(({ key, name, grade, icon: Icon }) => {
          const baseRate = rates?.[key];
          return (
            <div
              key={key}
              className="group flex min-w-0 flex-col justify-between gap-5 rounded-lg border border-white/10 bg-[#111111] p-4 transition-colors duration-300 hover:border-[#D4AF37]/50 sm:p-5"
            >
              <dt className="flex min-w-0 flex-col items-start gap-3 min-[540px]:flex-row min-[540px]:items-center">
                <span className="grid size-9 shrink-0 place-items-center rounded-md bg-[#D4AF37]/10 text-[#D4AF37] group-hover:bg-[#D4AF37]/15">
                  <Icon className="size-[18px]" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm font-bold leading-snug text-white">{name}</span>
                  <span className="mt-0.5 block text-xs text-zinc-400">{grade}</span>
                </span>
              </dt>
              <dd className="border-t border-white/10 pt-3">
                {baseRate != null ? (
                  <>
                    <span className="flex flex-wrap items-baseline gap-x-1.5 text-[#F1E5AC]">
                      <span className="text-sm font-semibold">Rs</span>
                      <span className="text-3xl font-black tabular-nums sm:text-4xl">
                        {priceFormatter.format(baseRate + priceAdjustment)}
                      </span>
                    </span>
                    <span className="mt-0.5 block text-xs text-zinc-400">per litre</span>
                  </>
                ) : (
                  <span className="block min-h-13 py-2 text-sm font-semibold text-zinc-300">
                    Rate unavailable
                  </span>
                )}
              </dd>
            </div>
          );
        })}
      </dl>

      <div className="space-y-1.5 text-xs leading-relaxed text-zinc-400">
        {rates && (
          <p className="font-medium text-zinc-300">
            {rates.isSnapshot ? "Feed unavailable. Reference rates effective " : "Notice effective "}
            <time dateTime={rates.effectiveDate}>
              {dateFormatter.format(new Date(`${rates.effectiveDate}T00:00:00+05:00`))}
            </time>
            .
          </p>
        )}
        <p>Displayed prices include Rs {priceFormatter.format(priceAdjustment)} per litre added to the OGRA ex-depot rates.</p>
        <a
          href={rates?.sourceUrl ?? "https://eklitre.pk/data/"}
          className="inline-flex items-center gap-1 text-[#E4C96A] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
        >
          {rates?.isSnapshot ? "OGRA price notice" : "ek litre, from OGRA and PSO notifications"}
          <ArrowUpRight aria-hidden="true" className="size-3 shrink-0" />
        </a>
      </div>
    </section>
  );
}
