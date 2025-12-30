import { getProjects, getWeeklyWinner } from './actions'
import { ProjectGallery } from '@/components/ProjectGallery'
import { HallOfFame } from '@/components/HallOfFame'
import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'

export default async function Home() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const projects = await getProjects()
  const weeklyWinner = await getWeeklyWinner()

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-500/10 via-transparent to-transparent" />
        <div className="relative max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            <span className="gradient-text">Fal-Build Weekly</span>
          </h1>
          <p className="text-lg sm:text-xl text-muted max-w-2xl mx-auto mb-8">
            Showcase your AI projects, discover amazing creations, and vote for your favorites.
            Join our weekly competition and compete with the best AI builders.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {user ? (
              <Link
                href="/submit"
                className="btn-primary px-8 py-3 rounded-xl font-semibold text-white"
              >
                Submit Your Project
              </Link>
            ) : (
              <Link
                href="/login"
                className="btn-primary px-8 py-3 rounded-xl font-semibold text-white"
              >
                Sign in to Submit
              </Link>
            )}
            <Link
              href="/leaderboard"
              className="px-8 py-3 rounded-xl font-semibold bg-white/10 hover:bg-white/20 transition-colors"
            >
              View Leaderboard
            </Link>
          </div>
        </div>
      </section>

      {/* Hall of Fame */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <HallOfFame winner={weeklyWinner} />
      </div>

      {/* Projects Grid with Search & Filter */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {projects.length > 0 ? (
            <ProjectGallery projects={projects} isLoggedIn={!!user} />
          ) : (
            <div className="text-center py-20">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                <svg className="w-10 h-10 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">No projects yet</h3>
              <p className="text-muted mb-6">Be the first to submit an AI project!</p>
              {user ? (
                <Link
                  href="/submit"
                  className="btn-primary inline-flex px-6 py-2 rounded-lg font-medium text-white"
                >
                  Submit Project
                </Link>
              ) : (
                <Link
                  href="/login"
                  className="inline-flex px-6 py-2 rounded-lg font-medium bg-white/10 hover:bg-white/20 transition-colors"
                >
                  Sign in to Submit
                </Link>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
