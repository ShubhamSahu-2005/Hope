import { getSkills } from "@/app/actions/skills"
import { SkillCard } from "@/components/skill-card"
import { AddSkillButton } from "@/components/add-skill-button"
import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"
import { AnimatedBackground } from "@/components/animated-background"
import { PageTransition } from "@/components/page-transition"
import { StaggeredGrid } from "@/components/staggered-grid"
import { Plus, GraduationCap } from "lucide-react"

export default async function SkillsPage() {
  const skills = await getSkills()

  const stats = {
    total: skills.length,
    learning: skills.filter((s) => s.learning_status === "learning").length,
    mastered: skills.filter((s) => s.learning_status === "mastered").length,
    planning: skills.filter((s) => s.learning_status === "planning").length,
  }

  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      <Navigation />

      <PageTransition>
        <main className="container mx-auto px-4 py-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="mb-2 text-4xl font-bold text-[#FAE3C6]">Skills & Learning</h1>
              <p className="text-[#C1ABA6]">Track your learning journey and skill development</p>
            </div>

            <AddSkillButton />
          </div>

          <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="glass animate-fade-in rounded-xl p-6 transition-all hover:scale-105">
              <div className="text-3xl font-bold text-[#FAE3C6]">{stats.total}</div>
              <div className="text-sm text-[#C1ABA6]">Total Skills</div>
            </div>
            <div className="glass animate-fade-in rounded-xl p-6 transition-all hover:scale-105 [animation-delay:100ms]">
              <div className="text-3xl font-bold text-[#F564A9]">{stats.learning}</div>
              <div className="text-sm text-[#C1ABA6]">Currently Learning</div>
            </div>
            <div className="glass animate-fade-in rounded-xl p-6 transition-all hover:scale-105 [animation-delay:200ms]">
              <div className="text-3xl font-bold text-[#FAE3C6]">{stats.mastered}</div>
              <div className="text-sm text-[#C1ABA6]">Mastered</div>
            </div>
            <div className="glass animate-fade-in rounded-xl p-6 transition-all hover:scale-105 [animation-delay:300ms]">
              <div className="text-3xl font-bold text-[#C1ABA6]">{stats.planning}</div>
              <div className="text-sm text-[#C1ABA6]">Planning</div>
            </div>
          </div>

          {skills.length === 0 ? (
            <div className="glass flex min-h-[400px] flex-col items-center justify-center rounded-2xl p-12 text-center">
              <GraduationCap className="mb-4 h-16 w-16 animate-bounce text-[#C1ABA6]" />
              <h2 className="mb-2 text-2xl font-bold text-[#FAE3C6]">No skills tracked yet</h2>
              <p className="mb-6 text-[#C1ABA6]">Start tracking your learning journey</p>
              <AddSkillButton>
                <Button className="bg-[#F564A9] text-[#0a0a0a] transition-all hover:scale-105 hover:bg-[#FAA4BD]">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Your First Skill
                </Button>
              </AddSkillButton>
            </div>
          ) : (
            <StaggeredGrid>
              {skills.map((skill) => (
                <SkillCard key={skill.id} skill={skill} />
              ))}
            </StaggeredGrid>
          )}
        </main>
      </PageTransition>
    </div>
  )
}
