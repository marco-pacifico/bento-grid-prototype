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
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 auto-rows-auto">
        {CARDS.map((Component, index) => (
          <Component key={index} />
        ))}
      </div>
    </main>
  );
}

function CardContent({ isCollection = true }: { isCollection?: boolean }) {
  const content = isCollection
    ? {
        name: "Collection name",
        description: "Collection description",
        image: collectionimage,
      }
    : {
        name: "Product name",
        description: "$99",
        image: productimage,
      };

  return (
    <>
      <Image
        src={content.image}
        alt="Image"
        className="h-full w-full object-cover object-center overflow-hidden"
      ></Image>
      <div className="p-3">
        <h2 className="text-sm font-semibold">{content.name}</h2>
        <p className="text-sm">{content.description}</p>
      </div>
    </>
  );
}

function CardContainer({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`bg-gray-100 min-w-fit flex flex-col rounded-lg overflow-hidden ${className}`}
    >
      {children}
    </div>
  );
}

function WideCollectionCard() {
  return (
    <CardContainer className="col-span-1 sm:col-span-4 row-span-3 aspect-[4/1]">
      <CardContent />
    </CardContainer>
  );
}

function ProductCard() {
  return (
    <CardContainer className="col-span-1 sm:col-span-2 row-span-4">
      <CardContent isCollection={false} />
    </CardContainer>
  );
}

function CategoryCard() {
  return (
    <div className="bg-blue-500 col-span-1 sm:col-span-2 row-span-2 rounded-lg min-h-[160px] flex items-center justify-center">
      <h2 className="text-sm font-semibold p-4 text-white">Category</h2>
    </div>
  );
}

function TallCollectionCard() {
  return (
    <CardContainer className="col-span-1 sm:col-span-2 row-span-4">
      <CardContent />
    </CardContainer>
  );
}

function SmallProductCard() {
  return (
    <CardContainer className="col-span-1 sm:col-span-1 row-span-2">
      <CardContent isCollection={false} />
    </CardContainer>
  );
}

const CARDS = [
  WideCollectionCard,
  ProductCard,
  ProductCard,
  CategoryCard,
  TallCollectionCard,
  SmallProductCard,
  SmallProductCard,
  SmallProductCard,
  SmallProductCard,
  CategoryCard,
  TallCollectionCard,
];
