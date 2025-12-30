import { LeaderboardTable } from '@/components/leaderboard-table'
import { createClient } from '@/utils/supabase/server'
import { Trophy } from 'lucide-react'
import { LeaderboardFilter } from '@/components/leaderboard-filter'
import { Suspense } from 'react'

export default async function LeaderboardPage({
    searchParams,
}: {
    searchParams: Promise<{ time?: string }>
}) {
    const { time } = await searchParams
    const isWeekly = time !== 'all'
    const supabase = (await createClient()) as any

    let query = supabase
        .from('projects')
        .select(`
      *,
      votes:votes(count)
    `)

    if (isWeekly) {
        const oneWeekAgo = new Date()
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7)
        query = query.gte('created_at', oneWeekAgo.toISOString())
    }

    const { data: projects, error } = await query

    if (error) {
        console.error('Error fetching leaderboard:', error)
    }

    const sortedProjects = (projects || []).map((p: any) => ({
        ...p,
        vote_count: (p.votes as any)?.[0]?.count || 0
    })).sort((a: any, b: any) => b.vote_count - a.vote_count)

    return (
        <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
            <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
                <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
                    <div className="max-w-lg">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center">
                                <Trophy size={20} className="text-black fill-current" />
                            </div>
                            <h1 className="text-3xl font-bold tracking-tight">Leaderboard</h1>
                        </div>
                        <p className="text-zinc-400">
                            The top-voted AI applications built with Fal. Ranking is determined by community votes.
                        </p>
                    </div>

                    <Suspense>
                        <LeaderboardFilter />
                    </Suspense>
                </header>

                <div className="bg-zinc-950 border border-zinc-900 rounded-2xl overflow-hidden shadow-2xl shadow-white/5">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-zinc-900 bg-zinc-900/30">
                                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-zinc-500 w-16">Rank</th>
                                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-zinc-500">Project</th>
                                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-zinc-500 hidden sm:table-cell">Category</th>
                                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-zinc-500 text-right">Votes</th>
                            </tr>
                        </thead>
                        {sortedProjects.length === 0 ? (
                            <tbody>
                                <tr>
                                    <td colSpan={4} className="px-6 py-20 text-center text-zinc-600 italic font-mono text-sm">
                                        No submissions found {isWeekly ? "this week" : "yet"}.
                                    </td>
                                </tr>
                            </tbody>
                        ) : (
                            <LeaderboardTable
                                projects={sortedProjects}
                            />
                        )}
                    </table>
                </div>
            </main>
        </div>
    )
}
