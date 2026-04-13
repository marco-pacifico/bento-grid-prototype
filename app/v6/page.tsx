import Link from "next/link";

type BentoCard = {
  title: string;
  description: string;
  className: string;
  tone: "neutral" | "primary" | "accent" | "success";
};

const CARDS: BentoCard[] = [
  {
    title: "Spring Launch",
    description: "Fresh arrivals curated for lighter layers and brighter colors.",
    className: "sm:col-span-4 row-span-3",
    tone: "primary",
  },
  {
    title: "Weekly Edit",
    description: "Seven picks selected by our in-house stylists.",
    className: "sm:col-span-2 row-span-3",
    tone: "neutral",
  },
  {
    title: "Linen Shirt",
    description: "Breathable essentials for everyday wear.",
    className: "sm:col-span-2 row-span-2",
    tone: "accent",
  },
  {
    title: "Travel Capsule",
    description: "Pack less, style more, and stay ready for any stop.",
    className: "sm:col-span-2 row-span-2",
    tone: "success",
  },
  {
    title: "Accessories",
    description: "Belts, bags, and details that finish the look.",
    className: "sm:col-span-2 row-span-2",
    tone: "neutral",
  },
  {
    title: "Best Seller",
    description: "The product everyone keeps adding to cart.",
    className: "sm:col-span-3 row-span-2",
    tone: "accent",
  },
  {
    title: "Category Spotlight",
    description: "Explore elevated basics designed to mix and match.",
    className: "sm:col-span-3 row-span-2",
    tone: "primary",
  },
];

const TONE_STYLES: Record<BentoCard["tone"], string> = {
  neutral: "bg-zinc-100 text-zinc-900",
  primary:
    "bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-500 text-white",
  accent: "bg-gradient-to-br from-rose-500 via-fuchsia-500 to-violet-500 text-white",
  success: "bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 text-white",
};

export default function V6Page() {
  return (
    <main className="p-4 sm:p-24 mx-auto max-w-7xl min-w-full">
      <Link href="/" className="underline">
        Back
      </Link>
      <h1 className="mt-4 text-3xl font-bold tracking-tight">V6</h1>
      <p className="text-sm text-zinc-600 mt-1 mb-6">
        A denser editorial-style grid with mixed feature, collection, and product cards.
      </p>

      <section className="grid grid-cols-1 sm:grid-cols-6 gap-4 auto-rows-[96px]">
        {CARDS.map((card) => (
          <article
            key={card.title}
            className={`rounded-2xl p-5 flex flex-col justify-between overflow-hidden ${card.className} ${TONE_STYLES[card.tone]}`}
          >
            <div className="text-xs uppercase tracking-[0.14em] opacity-80">
              Bento v6
            </div>
            <div>
              <h2 className="text-lg font-semibold">{card.title}</h2>
              <p className="text-sm mt-1 opacity-90">{card.description}</p>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
