"use client"

import { toast } from "sonner"
import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { ThemeToggle } from "./theme-toggle"
import { useConvexAuth } from "convex/react"
import { Button } from "@base-ui/react/button"
import { authClient } from "@/lib/auth-client"
import { useRouter } from "next/navigation"
import { SearchInput } from "./SearchInput"


export function Navbar() {
  const { isAuthenticated, isLoading } = useConvexAuth();
  const router = useRouter()
  return (
    <nav className="w-full max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-5 flex items-center justify-between">
      <div className="flex items-center gap-8">
        <Link href="/">
          <h1 className="text-3xl font-bold">
            Next<span className="text-emerald-800">Pro</span>
          </h1>
        </Link>

        <div className="flex items-center gap-2">
          <Link className={buttonVariants({ variant: "ghost" })} href="/">Home</Link>
          <Link className={buttonVariants({ variant: "ghost" })} href="/blog">Blog</Link>
          <Link className={buttonVariants({ variant: "ghost" })} href="/create">Create</Link>
        </div>
      </div>

      
        <div className="hidden md:block mr-2">
          <SearchInput/>
        </div>
      

{isLoading ? null : isAuthenticated ? (
  <Button 
  className={buttonVariants()}
  onClick={() => authClient.signOut({
    fetchOptions:{
      onSuccess: () => {
        toast.success('Logged out successfully');
        router.push('/')
      },
      onError: (error) => {
        toast.error(error.error.message)
      },
    },
  })}>
    Logout
  </Button>
) : (
  <>
     <div className="flex items-center gap-2">
        <Link className={buttonVariants()} href="/auth/sign-up">Sign Up</Link>
        <Link className={buttonVariants({ variant: "secondary" })} href="/auth/login">Login</Link>      
      </div>
  </>
  
)}
<ThemeToggle/>  
 </nav>
  )
}