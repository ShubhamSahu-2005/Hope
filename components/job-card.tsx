"use client"

import { type Job, deleteJob, updateJobStatus } from "@/app/actions/jobs"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreVertical, ExternalLink, Trash2, Edit } from "lucide-react"
import { useState, useTransition } from "react"
import { JobDialog } from "./job-dialog"

const statusColors = {
  applied: "bg-[#c2e6d1] text-[#2d2d2d]",
  interviewing: "bg-[#a7cab1] text-[#2d2d2d]",
  offer: "bg-[#4a4a4a] text-white",
  rejected: "bg-[#2d2d2d] text-white",
}

const statusOptions = ["applied", "interviewing", "offer", "rejected"]

export function JobCard({ job }: { job: Job }) {
  const [isPending, startTransition] = useTransition()
  const [isEditOpen, setIsEditOpen] = useState(false)

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this job?")) {
      startTransition(async () => {
        await deleteJob(job.id)
      })
    }
  }

  const handleStatusChange = (newStatus: string) => {
    startTransition(async () => {
      await updateJobStatus(job.id, newStatus)
    })
  }

  return (
    <>
      <Card className="glass group relative overflow-hidden p-4 sm:p-6 transition-all duration-300 hover:shadow-lg">
        <div className="absolute inset-0 bg-gradient-to-br from-[#c2e6d1]/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <div className="relative">
          <div className="mb-4 flex items-start justify-between">
            <div className="flex-1">
              <h3 className="mb-1 text-base sm:text-xl font-bold text-[#2d2d2d]">{job.title}</h3>
              <p className="text-sm sm:text-lg text-[#333333]">{job.company}</p>
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="glass-strong">
                <DropdownMenuItem onClick={() => setIsEditOpen(true)}>
                  <Edit className="mr-2 h-4 w-4" />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleDelete} className="text-destructive">
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="mb-4 flex flex-wrap gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Badge className={`cursor-pointer ${statusColors[job.status as keyof typeof statusColors]}`}>
                  {job.status}
                </Badge>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="glass-strong">
                {statusOptions.map((status) => (
                  <DropdownMenuItem key={status} onClick={() => handleStatusChange(status)}>
                    {status}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {job.location && (
              <Badge variant="outline" className="text-xs sm:text-sm border-[#e5e5e5] text-[#333333]">
                {job.location}
              </Badge>
            )}
            {job.salary_range && (
              <Badge variant="outline" className="text-xs sm:text-sm border-[#e5e5e5] text-[#333333]">
                {job.salary_range}
              </Badge>
            )}
          </div>

          {job.description && <p className="mb-4 line-clamp-3 text-xs sm:text-sm text-[#333333]">{job.description}</p>}

          {job.notes && (
            <div className="mb-4 rounded-lg bg-[#f5f5f5] p-3">
              <p className="text-xs sm:text-sm text-[#2d2d2d]">{job.notes}</p>
            </div>
          )}

          <div className="flex items-center justify-between text-xs text-[#333333]">
            <span>Applied {new Date(job.applied_date).toLocaleDateString()}</span>
            {job.job_url && (
              <a
                href={job.job_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-[#88b7b5] hover:text-[#a7cab1] transition-colors"
              >
                View Job <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        </div>
      </Card>

      <JobDialog open={isEditOpen} onOpenChange={setIsEditOpen} job={job} />
    </>
  )
}
