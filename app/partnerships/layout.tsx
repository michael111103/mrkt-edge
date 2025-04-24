interface PartnershipsLayoutProps {
  children: React.ReactNode;
}

export default async function PartnershipsLayout({
  children,
}: PartnershipsLayoutProps) {
  return (
    <>
      <main className="mx-auto flex-1 overflow-hidden">{children}</main>
    </>
  );
}
