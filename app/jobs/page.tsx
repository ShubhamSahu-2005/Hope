import { getJobs } from "@/app/actions/jobs"
import { JobCard } from "@/components/job-card"
import { AddJobButton } from "@/components/add-job-button"
import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"
import { AnimatedBackground } from "@/components/animated-background"
import { PageTransition } from "@/components/page-transition"
import { StaggeredGrid } from "@/components/staggered-grid"
import { Plus, Briefcase } from "lucide-react"

export default async function JobsPage() {
  const jobs = await getJobs()

  const stats = {
    total: jobs.length,
    applied: jobs.filter((j) => j.status === "applied").length,
    interviewing: jobs.filter((j) => j.status === "interviewing").length,
    offers: jobs.filter((j) => j.status === "offer").length,
  }

  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      <Navigation />

      <PageTransition>
        <main className="container mx-auto px-4 py-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="mb-2 text-4xl font-bold text-[#FAE3C6]">Job Applications</h1>
              <p className="text-[#C1ABA6]">Track and manage your job search journey</p>
            </div>

            <AddJobButton />
          </div>

          <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="glass animate-fade-in rounded-xl p-6 transition-all hover:scale-105">
              <div className="text-3xl font-bold text-[#FAE3C6]">{stats.total}</div>
              <div className="text-sm text-[#C1ABA6]">Total Applications</div>
            </div>
            <div className="glass animate-fade-in rounded-xl p-6 transition-all hover:scale-105 [animation-delay:100ms]">
              <div className="text-3xl font-bold text-[#FAA4BD]">{stats.applied}</div>
              <div className="text-sm text-[#C1ABA6]">Applied</div>
            </div>
            <div className="glass animate-fade-in rounded-xl p-6 transition-all hover:scale-105 [animation-delay:200ms]">
              <div className="text-3xl font-bold text-[#F564A9]">{stats.interviewing}</div>
              <div className="text-sm text-[#C1ABA6]">Interviewing</div>
            </div>
            <div className="glass animate-fade-in rounded-xl p-6 transition-all hover:scale-105 [animation-delay:300ms]">
              <div className="text-3xl font-bold text-[#FAE3C6]">{stats.offers}</div>
              <div className="text-sm text-[#C1ABA6]">Offers</div>
            </div>
          </div>

          {jobs.length === 0 ? (
            <div className="glass flex min-h-[400px] flex-col items-center justify-center rounded-2xl p-12 text-center">
              <Briefcase className="mb-4 h-16 w-16 animate-bounce text-[#C1ABA6]" />
              <h2 className="mb-2 text-2xl font-bold text-[#FAE3C6]">No jobs yet</h2>
              <p className="mb-6 text-[#C1ABA6]">Start tracking your job applications</p>
              <AddJobButton>
                <Button className="bg-[#F564A9] text-[#0a0a0a] transition-all hover:scale-105 hover:bg-[#FAA4BD]">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Your First Job
                </Button>
              </AddJobButton>
            </div>
          ) : (
            <StaggeredGrid>
              {jobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </StaggeredGrid>
          )}
        </main>
      </PageTransition>
    </div>
  )
}
