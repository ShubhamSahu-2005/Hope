"use client"

import { JobDialog } from "@/components/job-dialog"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { useState } from "react"

interface AddJobButtonProps {
  children?: React.ReactNode
  className?: string
}

export function AddJobButton({ children, className }: AddJobButtonProps) {
  const [isOpen, setIsOpen] = useState(false)

  const handleClick = () => {
    setIsOpen(true)
  }

  return (
    <>
      <div onClick={handleClick}>
        {children || (
          <Button 
            className={`bg-[#F564A9] text-[#0a0a0a] transition-all hover:scale-105 hover:bg-[#FAA4BD] ${className || ''}`}
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Job
          </Button>
        )}
      </div>
      <JobDialog open={isOpen} onOpenChange={setIsOpen} />
    </>
  )
}
