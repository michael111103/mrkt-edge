import Link from "next/link";
import Image from "next/image";

export default function NvdaBlogPage() {
  return (
    <div className="container max-w-7xl mx-auto px-4 mt-4">
      <div className="relative">
        <h1 className="text-4xl font-normal mb-12 text-left text-white">
          Latest Research
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Link
          href="/research/nvda"
          className="group block bg-zinc-900 rounded-lg overflow-hidden hover:bg-zinc-800 transition-colors"
        >
          <div className="aspect-[16/9] relative w-full overflow-hidden">
            <Image
              src="/...png"
              alt="$NVDA Market Cap Analysis"
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
          <div className="p-6 space-y-3">
            <h2 className="text-xl font-medium text-white group-hover:text-zinc-300 transition-colors ">
              $NVDA Hits $4 Trillion: Key Drivers Behind the Surge
            </h2>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-zinc-400">July 10th, 2025</span>
              <span className="text-zinc-600">•</span>
              <span className="text-zinc-400">6 min read</span>
            </div>
            <p className="text-zinc-400 line-clamp-3 text-sm">
              Explore why NVIDIA's market cap crossed $4T — from AI chip demand to strategic growth moves.
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
}
