import { UserButton, SignedIn, SignedOut } from "@clerk/nextjs";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <header className="p-4 flex justify-between items-center border-b">
        <Link href="/">
          <h1 className="text-2xl font-bold">GlowUp AI</h1>
        </Link>
        <div>
          <SignedIn>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
          <SignedOut>
            <Link href="/sign-in" className="mr-4">Sign In</Link>
            <Link href="/sign-up">Sign Up</Link>
          </SignedOut>
        </div>
      </header>
      <main className="p-4">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Welcome to GlowUp AI</h2>
          <p className="text-lg">AI-Powered Image Enhancement for Everyone</p>
        </div>
      </main>
    </div>
  );
}
