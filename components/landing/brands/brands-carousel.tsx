import Image from "next/image";

export function BrandsCarousel() {
  return (
    <div className="h-3/4 bg-black">
      <p className="text-center py-4 text-white text-lg font-semibold">
        Crafted By
      </p>
      <div className="flex justify-center items-center space-x-8 py-6">
        <Image
          src="/laravel_logo_white.svg"
          alt="Laravel"
          width={120}
          height={40}
        />
        <Image
          src="/savvycal_logo_white.svg"
          alt="SavvyCal"
          width={120}
          height={40}
        />
        <Image
          src="/tuple_logo_white.svg"
          alt="Tuple"
          width={120}
          height={40}
        />
      </div>
    </div>
  );
}
