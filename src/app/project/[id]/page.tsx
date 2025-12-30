import { notFound } from 'next/navigation'
import { getProjectById, getProjectComments } from '@/app/actions'
import { createClient } from '@/utils/supabase/server'
import { Github, ExternalLink, ArrowUp, MessageSquare, Calendar, User } from 'lucide-react'
import Link from 'next/link'
import { CommentSection } from '@/components/CommentSection'
import { VoteButton } from '@/components/VoteButton'

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const project = await getProjectById(id)
    const comments = await getProjectComments(id)

    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!project) {
        notFound()
    }

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        })
    }

    return (
        <div className="min-h-screen bg-black text-white pt-20">
            {/* Hero Section */}
            <div className="relative">
                <div className="aspect-[21/9] max-h-[400px] w-full overflow-hidden bg-zinc-900">
                    {project.image_url ? (
                        <img
                            src={project.image_url}
                            alt={project.title}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-zinc-900 to-zinc-950">
                            <span className="text-6xl opacity-20">🚀</span>
                        </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-8">
                    <div className="max-w-5xl mx-auto">
                        <div className="flex items-start justify-between gap-6">
                            <div className="flex-1">
                                <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-3">
                                    {project.title}
                                </h1>
                                <div className="flex items-center gap-4 text-sm text-zinc-400">
                                    <div className="flex items-center gap-2">
                                        <User size={14} />
                                        <span>{project.author?.full_name || project.author?.email?.split('@')[0] || 'Anonymous'}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Calendar size={14} />
                                        <span>{formatDate(project.created_at)}</span>
                                    </div>
                                </div>
                            </div>

                            <VoteButton
                                projectId={project.id}
                                initialCount={project.vote_count}
                                hasVoted={project.has_voted}
                                isLoggedIn={!!user}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="max-w-5xl mx-auto px-4 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Description */}
                        <section>
                            <h2 className="text-lg font-bold mb-4 uppercase tracking-widest text-zinc-500">About</h2>
                            <p className="text-zinc-300 leading-relaxed text-lg">
                                {project.description}
                            </p>
                        </section>

                        {/* Tech Stack */}
                        {project.tools && project.tools.length > 0 && (
                            <section>
                                <h2 className="text-lg font-bold mb-4 uppercase tracking-widest text-zinc-500">Tech Stack</h2>
                                <div className="flex flex-wrap gap-2">
                                    {project.tools.map((tool: string, index: number) => (
                                        <span
                                            key={index}
                                            className="px-3 py-1.5 rounded-full bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-medium"
                                        >
                                            {tool}
                                        </span>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Comments Section */}
                        <section>
                            <h2 className="text-lg font-bold mb-6 uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                                <MessageSquare size={18} />
                                Discussion ({project.comment_count})
                            </h2>
                            <CommentSection
                                projectId={project.id}
                                initialComments={comments}
                                isLoggedIn={!!user}
                                currentUserId={user?.id}
                            />
                        </section>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Links */}
                        <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6 space-y-4">
                            <h3 className="font-bold text-sm uppercase tracking-widest text-zinc-500">Links</h3>

                            {project.demo_url && (
                                <a
                                    href={project.demo_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 w-full bg-white text-black px-4 py-3 rounded-xl font-bold text-sm hover:bg-zinc-200 transition-colors"
                                >
                                    <ExternalLink size={18} />
                                    Live Demo
                                </a>
                            )}

                            {project.github_url && (
                                <a
                                    href={project.github_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 w-full bg-zinc-900 border border-zinc-800 text-white px-4 py-3 rounded-xl font-medium text-sm hover:bg-zinc-800 transition-colors"
                                >
                                    <Github size={18} />
                                    View Source
                                </a>
                            )}
                        </div>

                        {/* Category */}
                        <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6">
                            <h3 className="font-bold text-sm uppercase tracking-widest text-zinc-500 mb-3">Category</h3>
                            <span className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 text-sm font-medium">
                                {project.category}
                            </span>
                        </div>

                        {/* Stats */}
                        <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6">
                            <h3 className="font-bold text-sm uppercase tracking-widest text-zinc-500 mb-4">Stats</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="text-center p-4 bg-zinc-900/50 rounded-xl">
                                    <div className="text-2xl font-black">{project.vote_count}</div>
                                    <div className="text-xs text-zinc-500 uppercase tracking-widest">Votes</div>
                                </div>
                                <div className="text-center p-4 bg-zinc-900/50 rounded-xl">
                                    <div className="text-2xl font-black">{project.comment_count}</div>
                                    <div className="text-xs text-zinc-500 uppercase tracking-widest">Comments</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
