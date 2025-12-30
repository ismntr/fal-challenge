import { getLeaderboard } from '@/app/actions'
import { createClient } from '@/lib/supabase/server'
import { ProjectCard } from '@/components/ProjectCard'

export default async function LeaderboardPage() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    const projects = await getLeaderboard()

    return (
        <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold mb-4">
                        <span className="gradient-text">Leaderboard</span>
                    </h1>
                    <p className="text-muted text-lg">
                        Top projects ranked by community votes
                    </p>
                </div>

                {/* Podium for Top 3 */}
                {projects.length >= 3 && (
                    <div className="flex items-end justify-center gap-4 mb-12">
                        {/* 2nd Place */}
                        <div className="flex flex-col items-center">
                            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-zinc-400 to-zinc-600 flex items-center justify-center text-4xl mb-2 shadow-lg">
                                🥈
                            </div>
                            <div className="bg-zinc-800 rounded-t-xl w-28 h-24 flex flex-col items-center justify-center">
                                <span className="text-sm text-muted truncate max-w-24 px-2">{projects[1]?.title}</span>
                                <span className="text-lg font-bold text-foreground">{projects[1]?.vote_count} votes</span>
                            </div>
                        </div>

                        {/* 1st Place */}
                        <div className="flex flex-col items-center">
                            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-yellow-400 to-amber-600 flex items-center justify-center text-5xl mb-2 shadow-lg animate-pulse">
                                🥇
                            </div>
                            <div className="bg-gradient-to-b from-yellow-500/20 to-zinc-800 rounded-t-xl w-32 h-32 flex flex-col items-center justify-center border-t-2 border-yellow-500/50">
                                <span className="text-sm text-muted truncate max-w-28 px-2">{projects[0]?.title}</span>
                                <span className="text-2xl font-bold text-foreground">{projects[0]?.vote_count} votes</span>
                            </div>
                        </div>

                        {/* 3rd Place */}
                        <div className="flex flex-col items-center">
                            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-orange-600 to-orange-800 flex items-center justify-center text-4xl mb-2 shadow-lg">
                                🥉
                            </div>
                            <div className="bg-zinc-800 rounded-t-xl w-28 h-20 flex flex-col items-center justify-center">
                                <span className="text-sm text-muted truncate max-w-24 px-2">{projects[2]?.title}</span>
                                <span className="text-lg font-bold text-foreground">{projects[2]?.vote_count} votes</span>
                            </div>
                        </div>
                    </div>
                )}

                {/* Full Rankings */}
                <div className="space-y-4">
                    {projects.map((project, index) => (
                        <div
                            key={project.id}
                            className={`relative ${index < 3 ? 'ring-2 ring-accent/30' : ''}`}
                        >
                            <ProjectCard
                                project={project}
                                isLoggedIn={!!user}
                                rank={index + 1}
                                showRank
                            />
                        </div>
                    ))}

                    {projects.length === 0 && (
                        <div className="text-center py-20">
                            <p className="text-muted">No projects yet. Be the first to submit!</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
