"use client"

import type React from "react"

import { createJob, updateJob, type Job } from "@/app/actions/jobs"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useTransition } from "react"

type JobDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  job?: Job
}

export function JobDialog({ open, onOpenChange, job }: JobDialogProps) {
  const [isPending, startTransition] = useTransition()

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)

    startTransition(async () => {
      if (job) {
        await updateJob(job.id, formData)
      } else {
        await createJob(formData)
      }
      onOpenChange(false)
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass-strong max-h-[90vh] overflow-y-auto sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="text-2xl text-[black]">
            {job ? "Edit Job Application" : "Add New Job Application"}
          </DialogTitle>
          <DialogDescription className="text-[#C1ABA6]">
            {job ? "Update your job application details" : "Track a new job application"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-[#C1ABA6]">
              Job Title *
            </Label>
            <Input
              id="title"
              name="title"
              defaultValue={job?.title}
              required
              className="glass border-[#C1ABA6]/30 text-[#C1ABA6]"
              placeholder="e.g. Senior Frontend Developer"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="company" className="text-[#C1ABA6]">
              Company *
            </Label>
            <Input
              id="company"
              name="company"
              defaultValue={job?.company}
              required
              className="glass border-[#C1ABA6]/30 text-[#FAE3C6]"
              placeholder="e.g. TechCorp Inc"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="status" className="text-[#C1ABA6]">
              Status *
            </Label>
            <Select name="status" defaultValue={job?.status || "applied"}>
              <SelectTrigger className="glass border-[#C1ABA6]/30 text-[black]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="glass-strong">
                <SelectItem value="applied">Applied</SelectItem>
                <SelectItem value="interviewing">Interviewing</SelectItem>
                <SelectItem value="offer">Offer</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="location" className="text-[#C1ABA6]">
                Location
              </Label>
              <Input
                id="location"
                name="location"
                defaultValue={job?.location || ""}
                className="glass border-[#C1ABA6]/30 text-[#FAE3C6]"
                placeholder="e.g. Remote, San Francisco"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="salary_range" className="text-[#C1ABA6]">
                Salary Range
              </Label>
              <Input
                id="salary_range"
                name="salary_range"
                defaultValue={job?.salary_range || ""}
                className="glass border-[#C1ABA6]/30 text-[#FAE3C6]"
                placeholder="e.g. $100k - $140k"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="job_url" className="text-[#C1ABA6]">
              Job URL
            </Label>
            <Input
              id="job_url"
              name="job_url"
              type="url"
              defaultValue={job?.job_url || ""}
              className="glass border-[#C1ABA6]/30 text-[#FAE3C6]"
              placeholder="https://..."
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-[#C1ABA6]">
              Job Description
            </Label>
            <Textarea
              id="description"
              name="description"
              defaultValue={job?.description || ""}
              className="glass min-h-[100px] border-[#C1ABA6]/30 text-[#FAE3C6]"
              placeholder="Paste the job description here..."
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes" className="text-[#C1ABA6]">
              Notes
            </Label>
            <Textarea
              id="notes"
              name="notes"
              defaultValue={job?.notes || ""}
              className="glass min-h-[80px] border-[#C1ABA6]/30 text-[#FAE3C6]"
              placeholder="Add your notes, interview dates, contacts, etc."
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="border-[#C1ABA6]/30 text-[#C1ABA6]"
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isPending} className="bg-[#F564A9] text-[#0a0a0a] hover:bg-[#FAA4BD]">
              {isPending ? "Saving..." : job ? "Update Job" : "Add Job"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
