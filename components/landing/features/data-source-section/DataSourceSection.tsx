import Globe from "@/components/magicui/globe";
import { useInView } from "react-intersection-observer";

export function DataSourceSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="relative">
      <div
        ref={ref}
        className={`absolute inset-0 transition-opacity duration-1000 ${
          inView ? "opacity-100" : "opacity-0"
        }`}
      >
        <Globe className="w-64 h-64" />
      </div>
      <div className="flex flex-col items-center text-center mt-80">
        <span className="text-5xl font-semibold">World Class Data</span>
        <p className="mt-3 text-lg text-gray-400 max-w-[40rem]">
          The leading services cost 25k+ USD a month
        </p>
        <p className="max-w-[40rem]">
          <span className="font-bold text-lg text-purple-400 opacity-70">
            we offer the same caliber of data for a fraction of the price
          </span>
        </p>
      </div>
    </section>
  );
}
