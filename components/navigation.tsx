"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { UserButton } from "@clerk/nextjs"
import { Briefcase, GraduationCap } from "lucide-react"
import { ThemeSwitch } from "./ui/theme-switch"
import { cn } from "@/lib/utils"

export function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="glass-strong sticky top-0 z-50 border-b border-[#C1ABA6]/20">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-2xl font-bold text-[#F564A9]">
            TrackFlow
          </Link>

          <div className="flex gap-1">
            <Link
              href="/jobs"
              className={cn(
                "flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all",
                pathname === "/jobs"
                  ? "bg-[#c2e6d1] text-[#333333]"
                  : "text-[#333333] hover:bg-[#f5f5f5]",
              )}
            >
              <Briefcase className="h-4 w-4" />
              Jobs
            </Link>

            <Link
              href="/skills"
              className={cn(
                "flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all",
                pathname === "/skills"
                  ? "bg-[#c2e6d1] text-[#333333]"
                  : "text-[#333333] hover:bg-[#f5f5f5]",
              )}
            >
              <GraduationCap className="h-4 w-4" />
              Skills
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-4">
         
          <UserButton
            appearance={{
              elements: {
                avatarBox: "h-9 w-9",
              },
            }}
          />
        </div>
      </div>
    </nav>
  )
}
