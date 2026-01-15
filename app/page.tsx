import Link from "next/link";
export default function Home() {
  return (
    <main className="p-4 sm:p-24 mx-auto max-w-7xl min-w-full">
      <h1>Bento Box Grid Prototypes</h1>
      <ol>
        <li className="py-4">
          <Link href={"/v1"} className="underline">
            Verson 1
          </Link>
        </li>
        <li className="py-4">
          <Link href={"/v2"} className="underline">
            Verson 2
          </Link>
        </li>
        <li className="py-4">
          <Link href={"/v3"} className="underline">
            Verson 3
          </Link>
        </li>
        <li className="py-4">
          <Link href={"/v4"} className="underline">
            Verson 4
          </Link>
        </li>
        <li className="py-4">
          <Link href={"/v5"} className="underline">
            Verson 5
          </Link>
        </li>
      </ol>
    </main>
  );
}
