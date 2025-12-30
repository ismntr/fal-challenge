'use client'

import { useState, useOptimistic, startTransition } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { voteAction } from '@/app/actions'
import { Database } from '@/lib/database.types'
import { toast } from 'sonner'
import { ArrowUp, Github, ExternalLink, Trophy, Settings, Trash2, X, AlertTriangle, MessageSquare } from 'lucide-react'
import { cn } from '@/lib/utils'

type Project = Database['public']['Tables']['projects']['Row'] & {
    vote_count: number
    has_voted: boolean
    comment_count?: number
}

interface ProjectCardProps {
    project: Project
    isLoggedIn: boolean
    isOwner?: boolean
    onDelete?: (id: string) => void
}

export function ProjectCard({ project, isLoggedIn, isOwner, onDelete }: ProjectCardProps) {
    const router = useRouter()
    const [optimisticVote, addOptimisticVote] = useOptimistic(
        { count: project.vote_count, voted: project.has_voted },
        (state, _) => ({
            count: state.voted ? state.count : state.count + 1,
            voted: true
        })
    )

    const [imgSrc, setImgSrc] = useState(project.image_url || "")
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
    const [isDeleting, setIsDeleting] = useState(false)

    const handleVote = async () => {
        if (!isLoggedIn) {
            router.push('/login')
            return
        }

        if (optimisticVote.voted) {
            toast.error('You already voted for this project')
            return
        }

        startTransition(() => {
            addOptimisticVote(null)
        })

        const result = await voteAction(project.id)

        if (result.error) {
            toast.error(result.error)
        } else {
            toast.success('Vote recorded!')
        }
    }

    const handleDelete = async () => {
        setIsDeleting(true)
        onDelete?.(project.id)
        setShowDeleteConfirm(false)
        setIsDeleting(false)
    }

    return (
        <>
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="group bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden hover:border-zinc-700 transition-all"
            >
                <div className="aspect-video relative overflow-hidden bg-zinc-900">
                    {imgSrc ? (
                        <img
                            src={imgSrc}
                            alt={project.title}
                            onError={() => setImgSrc("")}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-zinc-700 bg-zinc-900 border-b border-zinc-800">
                            <Trophy size={48} strokeWidth={1} />
                        </div>
                    )}
                    <div className="absolute top-3 right-3">
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-black/50 backdrop-blur-md border border-white/10 text-white">
                            {project.category}
                        </span>
                    </div>
                </div>

                <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                        <Link href={`/project/${project.id}`} className="font-semibold text-zinc-100 group-hover:text-white transition-colors hover:underline">
                            {project.title}
                        </Link>
                        <button
                            onClick={handleVote}
                            className={cn(
                                "flex items-center gap-1.5 px-2.5 py-1 rounded-md text-sm font-medium transition-all",
                                optimisticVote.voted
                                    ? "bg-white text-black"
                                    : "bg-zinc-900 text-zinc-400 border border-zinc-800 hover:border-zinc-700 hover:text-white"
                            )}
                        >
                            <ArrowUp size={14} className={cn(optimisticVote.voted ? "fill-current" : "")} />
                            {optimisticVote.count}
                        </button>
                    </div>

                    <p className="text-sm text-zinc-400 line-clamp-2 mb-2">
                        {project.description}
                    </p>

                    {/* Tools badges */}
                    {project.tools && project.tools.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-3">
                            {project.tools.slice(0, 3).map((tool: string, index: number) => (
                                <span
                                    key={index}
                                    className="px-2 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-medium"
                                >
                                    {tool}
                                </span>
                            ))}
                            {project.tools.length > 3 && (
                                <span className="px-2 py-0.5 text-[10px] text-zinc-500">
                                    +{project.tools.length - 3}
                                </span>
                            )}
                        </div>
                    )}

                    <div className="flex items-center justify-between pt-3 border-t border-zinc-900">
                        <div className="flex items-center gap-3">
                            {/* Comment count */}
                            <Link
                                href={`/project/${project.id}#comments`}
                                className="flex items-center gap-1 text-zinc-500 hover:text-white transition-colors text-sm"
                            >
                                <MessageSquare size={14} />
                                <span className="text-xs">{project.comment_count || 0}</span>
                            </Link>
                            {project.github_url && (
                                <a
                                    href={project.github_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-zinc-500 hover:text-white transition-colors"
                                >
                                    <Github size={18} />
                                </a>
                            )}
                            {project.demo_url && (
                                <a
                                    href={project.demo_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-zinc-500 hover:text-white transition-colors"
                                >
                                    <ExternalLink size={18} />
                                </a>
                            )}
                        </div>

                        {isOwner && (
                            <div className="flex items-center gap-2">
                                <Link
                                    href={`/edit/${project.id}`}
                                    className="p-1 px-2 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-all text-[10px] font-bold uppercase flex items-center gap-1"
                                >
                                    <Settings size={12} />
                                    Edit
                                </Link>
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.preventDefault()
                                        e.stopPropagation()
                                        setShowDeleteConfirm(true)
                                    }}
                                    className="p-1 px-2 rounded-md bg-red-500/5 border border-red-500/10 text-red-500/50 hover:text-red-500 hover:bg-red-500/10 hover:border-red-500/20 transition-all text-[10px] font-bold uppercase flex items-center gap-1"
                                >
                                    <Trash2 size={12} />
                                    Delete
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </motion.div>

            {/* Delete Confirmation Modal */}
            <AnimatePresence>
                {showDeleteConfirm && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowDeleteConfirm(false)}
                            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                        />

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative w-full max-w-sm bg-zinc-950 border border-zinc-900 rounded-2xl p-6 shadow-2xl"
                        >
                            <button
                                onClick={() => setShowDeleteConfirm(false)}
                                className="absolute top-4 right-4 p-1.5 text-zinc-500 hover:text-white rounded-full hover:bg-zinc-900 transition-all"
                            >
                                <X size={18} />
                            </button>

                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2.5 bg-red-500/10 rounded-xl">
                                    <AlertTriangle size={22} className="text-red-500" />
                                </div>
                                <h2 className="text-lg font-bold text-white">Delete Project</h2>
                            </div>

                            <p className="text-sm text-zinc-400 mb-6">
                                Are you sure you want to delete <span className="text-white font-medium">"{project.title}"</span>? This action cannot be undone.
                            </p>

                            <div className="flex gap-3">
                                <button
                                    onClick={() => setShowDeleteConfirm(false)}
                                    className="flex-1 py-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 font-medium hover:bg-zinc-800 transition-all text-sm"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleDelete}
                                    disabled={isDeleting}
                                    className="flex-1 py-2.5 rounded-lg bg-red-500 text-white font-bold hover:bg-red-600 transition-all text-sm disabled:opacity-50"
                                >
                                    {isDeleting ? 'Deleting...' : 'Delete'}
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    )
}
