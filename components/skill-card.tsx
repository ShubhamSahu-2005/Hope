"use client"

import { type Skill, deleteSkill, updateSkillStatus } from "@/app/actions/skills"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreVertical, Trash2, Edit } from "lucide-react"
import { useState, useTransition } from "react"
import { SkillDialog } from "./skill-dialog"

const proficiencyColors = {
  beginner: "bg-[#c2e6d1] text-[#333333]",
  intermediate: "bg-[#a7cab1] text-[#333333]",
  advanced: "bg-[#4a4a4a] text-white",
  mastered: "bg-[#2d2d2d] text-white",
}

const statusColors = {
  planning: "bg-[#c2e6d1] text-[#333333]",
  learning: "bg-[#a7cab1] text-[#333333]",
  mastered: "bg-[#4a4a4a] text-white",
  paused: "bg-[#2d2d2d] text-white",
}

const statusOptions = ["planning", "learning", "mastered", "paused"]

export function SkillCard({ skill }: { skill: Skill }) {
  const [isPending, startTransition] = useTransition()
  const [isEditOpen, setIsEditOpen] = useState(false)

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this skill?")) {
      startTransition(async () => {
        await deleteSkill(skill.id)
      })
    }
  }

  const handleStatusChange = (newStatus: string) => {
    startTransition(async () => {
      await updateSkillStatus(skill.id, newStatus)
    })
  }

  return (
    <>
      <Card className="glass group relative overflow-hidden p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-[#F564A9]/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <div className="relative">
          <div className="mb-4 flex items-start justify-between">
            <div className="flex-1">
              <h3 className="mb-1 text-xl font-bold text-[#2d2d2d]">{skill.name}</h3>
              {skill.category && <p className="text-sm text-[#333333]">{skill.category}</p>}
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
                <Badge className={`cursor-pointer ${statusColors[skill.learning_status as keyof typeof statusColors]}`}>
                  {skill.learning_status}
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

            <Badge className={`${proficiencyColors[skill.proficiency_level as keyof typeof proficiencyColors]}`}>
              {skill.proficiency_level}
            </Badge>
          </div>

          {skill.description && <p className="mb-4 line-clamp-3 text-sm text-[#333333]">{skill.description}</p>}

          {skill.resources && (
            <div className="mb-4 rounded-lg bg-[#f5f5f5] p-3">
              <p className="text-xs font-semibold text-[#2d2d2d]">Resources:</p>
              <p className="text-sm text-[#333333]">{skill.resources}</p>
            </div>
          )}

          {skill.notes && (
            <div className="mb-4 rounded-lg bg-[#f5f5f5] p-3">
              <p className="text-sm text-[#333333]">{skill.notes}</p>
            </div>
          )}

          <div className="text-xs text-[#333333]">Started {new Date(skill.started_date).toLocaleDateString()}</div>
        </div>
      </Card>

      <SkillDialog open={isEditOpen} onOpenChange={setIsEditOpen} skill={skill} />
    </>
  )
}
