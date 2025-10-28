"use client"

import type React from "react"

import { createSkill, updateSkill, type Skill } from "@/app/actions/skills"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useTransition } from "react"

type SkillDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  skill?: Skill
}

export function SkillDialog({ open, onOpenChange, skill }: SkillDialogProps) {
  const [isPending, startTransition] = useTransition()

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)

    startTransition(async () => {
      if (skill) {
        await updateSkill(skill.id, formData)
      } else {
        await createSkill(formData)
      }
      onOpenChange(false)
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass-strong max-h-[90vh] overflow-y-auto sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="text-2xl text-black">{skill ? "Edit Skill" : "Add New Skill"}</DialogTitle>
          <DialogDescription className="text-[#C1ABA6]">
            {skill ? "Update your skill details" : "Track a new skill or learning goal"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-[#C1ABA6]">
              Skill Name *
            </Label>
            <Input
              id="name"
              name="name"
              defaultValue={skill?.name}
              required
              className="glass border-[#C1ABA6]/30 text-[black]"
              placeholder="e.g. Next.js 15"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category" className="text-[#C1ABA6]">
              Category
            </Label>
            <Input
              id="category"
              name="category"
              defaultValue={skill?.category || ""}
              className="glass border-[#C1ABA6]/30 text-[black]"
              placeholder="e.g. Framework, Language, Tool"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="proficiency_level" className="text-[#C1ABA6]">
                Proficiency Level *
              </Label>
              <Select name="proficiency_level" defaultValue={skill?.proficiency_level || "beginner"}>
                <SelectTrigger className="glass border-[#FAE3C6]/30 text-[black]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="glass-strong">
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                  <SelectItem value="mastered">Mastered</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="learning_status" className="text-[#C1ABA6]">
                Learning Status *
              </Label>
              <Select name="learning_status" defaultValue={skill?.learning_status || "learning"}>
                <SelectTrigger className="glass border-[#FAE3C6]/30 text-[black]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="glass-strong">
                  <SelectItem value="planning">Planning</SelectItem>
                  <SelectItem value="learning">Learning</SelectItem>
                  <SelectItem value="mastered">Mastered</SelectItem>
                  <SelectItem value="paused">Paused</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-[#C1ABA6]">
              Description
            </Label>
            <Textarea
              id="description"
              name="description"
              defaultValue={skill?.description || ""}
              className="glass min-h-[80px] border-[#FAE3C6]/30 text-[black]"
              placeholder="What are you learning and why?"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="resources" className="text-[#C1ABA6]">
              Learning Resources
            </Label>
            <Textarea
              id="resources"
              name="resources"
              defaultValue={skill?.resources || ""}
              className="glass min-h-[80px] border-[#FAE3C6]/30 text-[black]"
              placeholder="Courses, books, tutorials, documentation links..."
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes" className="text-[#C1ABA6]">
              Notes
            </Label>
            <Textarea
              id="notes"
              name="notes"
              defaultValue={skill?.notes || ""}
              className="glass min-h-[80px] border-[#FAE3C6]/30 text-[black]"
              placeholder="Progress notes, key learnings, next steps..."
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="border-[#FAE3C6]/30 text-[#C1ABA6]"
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isPending} className="bg-[#F564A9] text-[#0a0a0a] hover:bg-[#FAA4BD]">
              {isPending ? "Saving..." : skill ? "Update Skill" : "Add Skill"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
