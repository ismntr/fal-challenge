'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { voteForProject } from '@/app/actions'
import { type Project, CATEGORIES } from '@/lib/types'
import { useToast } from '@/components/ToastProvider'

interface ProjectCardProps {
    project: Project
    isLoggedIn: boolean
    rank?: number
    showRank?: boolean
}

const rankIcons: Record<number, string> = {
    1: '🥇',
    2: '🥈',
    3: '🥉',
}

const categoryColors: Record<string, string> = {
    image_gen: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
    video_gen: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
    llm_app: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    audio: 'bg-green-500/20 text-green-400 border-green-500/30',
    other: 'bg-zinc-500/20 text-zinc-400 border-zinc-500/30',
}

export function ProjectCard({ project, isLoggedIn, rank, showRank }: ProjectCardProps) {
    const [voteCount, setVoteCount] = useState(project.vote_count)
    const [hasVoted, setHasVoted] = useState(project.has_voted)
    const [isVoting, setIsVoting] = useState(false)
    const { showToast } = useToast()

    const categoryLabel = CATEGORIES.find(c => c.value === project.category)?.label || 'Other'

    const handleVote = async () => {
        if (!isLoggedIn) {
            showToast('Please sign in to vote', 'error')
            return
        }

        if (hasVoted) {
            showToast('You have already voted for this project', 'error')
            return
        }

        setVoteCount(prev => prev + 1)
        setHasVoted(true)
        setIsVoting(true)

        const result = await voteForProject(project.id)

        if (!result.success) {
            setVoteCount(prev => prev - 1)
            setHasVoted(false)
            showToast(result.error || 'Failed to vote', 'error')
        } else {
            showToast('Vote recorded!', 'success')
        }

        setIsVoting(false)
    }

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-card border border-border rounded-2xl overflow-hidden card-hover relative"
        >
            {showRank && rank && rank <= 3 && (
                <div className="absolute top-3 left-3 z-10 text-2xl">
                    {rankIcons[rank]}
                </div>
            )}

            {showRank && rank && rank > 3 && (
                <div className="absolute top-3 left-3 z-10 w-8 h-8 rounded-full bg-zinc-800 border border-border flex items-center justify-center text-sm font-bold text-muted">
                    {rank}
                </div>
            )}

            {project.image_url ? (
                <div className="aspect-video bg-zinc-900 relative overflow-hidden">
                    <img
                        src={project.image_url}
                        alt={project.title}
                        className="w-full h-full object-cover"
                    />
                </div>
            ) : (
                <div className="aspect-video bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                    <svg className="w-12 h-12 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                </div>
            )}

            <div className="p-5">
                <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-lg font-semibold text-foreground truncate flex-1">
                        {project.title}
                    </h3>
                    {project.category && (
                        <span className={`text-xs px-2 py-1 rounded-full border shrink-0 ${categoryColors[project.category] || categoryColors.other}`}>
                            {categoryLabel}
                        </span>
                    )}
                </div>

                <p className="text-sm text-muted line-clamp-2 mb-4">
                    {project.description}
                </p>

                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-pink-500" />
                        <span className="text-sm text-muted truncate max-w-[120px]">
                            Builder
                        </span>
                    </div>

                    <motion.button
                        onClick={handleVote}
                        disabled={isVoting}
                        whileTap={{ scale: 0.95 }}
                        className={`upvote-btn flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm border ${hasVoted
                            ? 'voted border-transparent'
                            : 'bg-white/5 border-border hover:border-accent'
                            }`}
                    >
                        <motion.svg
                            animate={{ y: hasVoted ? -2 : 0 }}
                            className={`w-4 h-4 transition-transform ${hasVoted ? 'text-white' : 'text-accent'}`}
                            fill={hasVoted ? 'currentColor' : 'none'}
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5 15l7-7 7 7"
                            />
                        </motion.svg>
                        <span className={hasVoted ? 'text-white' : 'text-foreground'}>{voteCount}</span>
                    </motion.button>
                </div>

                <div className="flex gap-2 mt-4 pt-4 border-t border-border">
                    <a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-sm text-muted hover:text-foreground transition-colors"
                    >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z" />
                        </svg>
                        GitHub
                    </a>
                    {project.demo_url && (
                        <a
                            href={project.demo_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-sm text-muted hover:text-foreground transition-colors"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                            Demo
                        </a>
                    )}
                </div>
            </div>
        </motion.div>
    )
}
