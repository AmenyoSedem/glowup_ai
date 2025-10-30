import { UserButton, SignedIn } from "@clerk/nextjs";
import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-gray-50 border-r p-4">
        <nav className="flex flex-col space-y-2">
          <Link href="/dashboard" className="font-semibold">Dashboard</Link>
          <Link href="/dashboard/gallery">Gallery</Link>
          <Link href="/dashboard/settings">Settings</Link>
          <Link href="/dashboard/billing">Billing</Link>
        </nav>
      </aside>
      <main className="flex-1">
        <header className="p-4 flex justify-between items-center border-b">
          <h1 className="text-xl font-bold">Dashboard</h1>
          <SignedIn>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
        </header>
        <div className="p-4">{children}</div>
      </main>
    </div>
  );
}
