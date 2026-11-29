
import { Navbar } from "@/components/web/navbar";
import HomePage from "../(shared-layout)/page";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Background homepage */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none"
      >
        <Navbar />
        <main className="mx-auto w-full max-w-7xl px-4 md:px-6 lg:px-8">
          <HomePage />
        </main>
      </div>

      {/* Sign-up overlay */}
      <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-background/50 p-4 backdrop-blur-md">
        <div className="relative w-full max-w-md">
          {/* Go back button */}
          <Link
            href="/"
            className={`${buttonVariants({
              variant: "secondary",
            })} mb-4`}
          >
            <ArrowLeft className="mr-2 size-4" />
            Go Back
          </Link>

          {/* Sign-up form */}
       <div className="w-full max-w-md">
  {children}
</div>
        </div>
      </div>
    </>
  );
}
