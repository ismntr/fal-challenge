import { CategoryFilter } from '@/components/category-filter'
import { ProjectCard } from '@/components/ProjectCard'
import { fetchProjects, getWeeklyWinner } from '@/app/actions'
import { createClient } from '@/utils/supabase/server'
import { WinnerBanner } from '@/components/winner-banner'
import { Suspense } from 'react'

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const { category } = await searchParams
  const projects = await fetchProjects(category)
  const winner = !category || category === 'All' ? await getWeeklyWinner() : null

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black pt-32 pb-20">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <section className="mb-20">
          <div className="max-w-3xl">
            <h1 className="text-6xl sm:text-8xl font-bold tracking-tighter mb-8 bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent leading-none">
              Build with Fal.<br />Win the Week.
            </h1>
            <p className="text-xl text-zinc-400 max-w-xl leading-relaxed font-light">
              The premier competition for AI applications built with fal.ai models.
              Join the elite creators, get voted by the community, and dominate the leaderboard.
            </p>
          </div>
        </section>

        {winner && <WinnerBanner project={winner} />}

        <section>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <Suspense>
              <CategoryFilter />
            </Suspense>
          </div>

          {projects.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 bg-zinc-950/50 border border-dashed border-zinc-900 rounded-3xl">
              <span className="text-4xl mb-4">🚀</span>
              <p className="text-zinc-400 font-medium text-lg">No vibe codes yet</p>
              <p className="text-sm text-zinc-600 mt-2">Be the first to ship something awesome!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project: any) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  isLoggedIn={!!user}
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
