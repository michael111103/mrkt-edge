"use client";

import { SiteHeader } from "@/components/site-header";
import { useRouter } from "next/navigation";

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  const handleNavigate = (href: string) => {
    router.push(`/${href}`);
  };

  return (
    <>
      <SiteHeader onNavigate={handleNavigate} />
      <main className="absolute inset-0 top-0 bg-black overflow-y-auto pt-24 pb-16">
        {children}
      </main>
    </>
  );
}
