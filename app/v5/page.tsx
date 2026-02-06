import Link from "next/link";
import Image from "next/image";
import collectionimage from "/public/collection.webp";
import productimage from "/public/product.webp";

export default function Home() {
  return (
    <main className="p-4 sm:p-24 mx-auto max-w-7xl sm:min-w-[800px]">
      <Link href={"/"} className="underline">
        Back
      </Link>
      <h1>V5</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[120px]">
        {CARDS.map((Component, index) => (
          <Component key={index} />
        ))}
      </div>
    </main>
  );
}

function CardShell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-xl overflow-hidden flex flex-col ${className}`}
    >
      {children}
    </div>
  );
}

function HeroCard() {
  return (
    <CardShell className="col-span-2 row-span-2 lg:col-span-3 lg:row-span-2 bg-gray-100">
      <div className="relative h-full">
        <Image
          src={collectionimage}
          alt="Shirts in neutral colors."
          fill
          sizes="(min-width: 1024px) 70vw, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="relative z-10 flex h-full flex-col justify-end gap-2 p-6 text-white">
          <span className="text-xs uppercase tracking-widest">Featured</span>
          <h2 className="text-2xl font-semibold">Quiet Essentials</h2>
          <p className="text-sm text-white/90">
            Build a capsule wardrobe with soft, durable basics.
          </p>
        </div>
      </div>
    </CardShell>
  );
}

function ProductHighlightCard() {
  return (
    <CardShell className="col-span-1 row-span-2 bg-white">
      <div className="relative h-40">
        <Image
          src={productimage}
          alt="Stacked shirts."
          fill
          sizes="(min-width: 1024px) 25vw, 50vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between gap-3 p-4">
        <div>
          <h3 className="text-base font-semibold">Everyday Crew</h3>
          <p className="text-sm text-gray-600">$48</p>
        </div>
        <span className="w-fit rounded-full bg-black px-3 py-1 text-xs font-semibold text-white">
          Shop now
        </span>
      </div>
    </CardShell>
  );
}

function StatCard() {
  return (
    <CardShell className="col-span-1 row-span-1 bg-slate-900 text-white p-4">
      <div className="flex h-full flex-col justify-between">
        <p className="text-xs uppercase tracking-widest text-white/70">
          Members
        </p>
        <div>
          <p className="text-2xl font-semibold">24k</p>
          <p className="text-xs text-white/70">New drops each month</p>
        </div>
      </div>
    </CardShell>
  );
}

function CategoryCard() {
  return (
    <CardShell className="col-span-1 row-span-1 bg-blue-600 text-white p-4">
      <div className="flex h-full flex-col justify-between">
        <p className="text-xs uppercase tracking-widest text-white/70">
          Category
        </p>
        <h3 className="text-lg font-semibold">Layering</h3>
      </div>
    </CardShell>
  );
}

function SplitCollectionCard() {
  return (
    <CardShell className="col-span-2 row-span-1 lg:col-span-2 bg-white">
      <div className="flex h-full">
        <div className="relative w-1/2">
          <Image
            src={collectionimage}
            alt="Folded shirts."
            fill
            sizes="(min-width: 1024px) 30vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="flex w-1/2 flex-col justify-between p-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-gray-500">
              Curated
            </p>
            <h3 className="text-base font-semibold">Warm Weather Set</h3>
            <p className="text-xs text-gray-500">6 pieces, 3 colors</p>
          </div>
          <span className="text-xs font-semibold text-gray-700">
            Explore
          </span>
        </div>
      </div>
    </CardShell>
  );
}

function PromoCard() {
  return (
    <CardShell className="col-span-1 row-span-1 bg-gradient-to-br from-amber-200 via-orange-200 to-rose-200 p-4">
      <div className="flex h-full flex-col justify-between">
        <p className="text-xs uppercase tracking-widest text-gray-600">
          Limited
        </p>
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Spring Edit</h3>
          <p className="text-xs text-gray-600">Ships in 24 hours</p>
        </div>
      </div>
    </CardShell>
  );
}

const CARDS = [
  HeroCard,
  ProductHighlightCard,
  StatCard,
  CategoryCard,
  SplitCollectionCard,
  PromoCard,
];
