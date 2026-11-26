import { Navbar } from "@/components/web/navbar"
import HomePage from "../(shared-layout)/page"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { buttonVariants } from "@/components/ui/button";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div aria-hidden className="pointer-events-none select-none">
        <Navbar />
        <main className="max-w-7xl mx-auto w-full px-4 md:px-6 lg:px-8">
          <HomePage />
        </main>
      </div>
=
      
        
    
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/50 backdrop-blur-md p-4">
      div
      <Link href="/" className={buttonVariants({ variant: "secondary"})}>
      <ArrowLeft className="size-4"/>
      Go Back
      </Link>
  <div className="w-full max-w-md">{children}</div>
</div>
    </>
  )
}