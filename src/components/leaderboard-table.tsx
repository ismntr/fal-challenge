'use client'

import { motion } from 'framer-motion'
import { ArrowUp, User } from 'lucide-react'

interface Project {
    id: string
    title: string
    description: string
    category: string
    image_url?: string
    vote_count: number
}

interface LeaderboardTableProps {
    projects: Project[]
    getRankEmoji: (rank: number) => React.ReactNode
}

export function LeaderboardTable({ projects }: { projects: Project[] }) {
    const getRankEmoji = (rank: number) => {
        switch (rank) {
            case 1: return <span className="text-xl">🥇</span>
            case 2: return <span className="text-xl">🥈</span>
            case 3: return <span className="text-xl">🥉</span>
            default: return <span className="text-zinc-500 font-mono text-sm">{rank}</span>
        }
    }

    return (
        <tbody className="divide-y divide-zinc-900/50">
            {projects.map((project, index) => (
                <motion.tr
                    key={project.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="group hover:bg-zinc-900/20 transition-colors"
                >
                    <td className="px-6 py-5">
                        {getRankEmoji(index + 1)}
                    </td>
                    <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center overflow-hidden shrink-0 shadow-inner">
                                {project.image_url ? (
                                    <img src={project.image_url} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                ) : (
                                    <User size={16} className="text-zinc-700" />
                                )}
                            </div>
                            <div>
                                <p className="font-semibold text-zinc-100 group-hover:text-white transition-colors">{project.title}</p>
                                <p className="text-xs text-zinc-500 line-clamp-1 max-w-[200px] sm:max-w-xs">{project.description}</p>
                            </div>
                        </div>
                    </td>
                    <td className="px-6 py-5 hidden sm:table-cell">
                        <span className="px-2 py-1 rounded-md bg-zinc-900/50 border border-zinc-800 text-[10px] font-bold uppercase tracking-wider text-zinc-500 group-hover:text-zinc-400 group-hover:border-zinc-700 transition-all">
                            {project.category}
                        </span>
                    </td>
                    <td className="px-6 py-5 text-right">
                        <div className="inline-flex items-center gap-1.5 text-zinc-100 font-mono font-bold group-hover:text-white transition-colors">
                            <ArrowUp size={14} className="text-zinc-500 group-hover:text-zinc-300 transition-colors" />
                            {project.vote_count}
                        </div>
                    </td>
                </motion.tr>
            ))}
        </tbody>
    )
}
