'use client'

import { useState, useOptimistic, startTransition } from 'react'
import { addCommentAction, deleteCommentAction } from '@/app/actions'
import { toast } from 'sonner'
import { Send, Loader2, Trash2, User } from 'lucide-react'

interface Comment {
    id: string
    content: string
    user_id: string
    created_at: string
    profiles?: {
        id: string
        email: string
        full_name?: string
        avatar_url?: string
    }
}

interface CommentSectionProps {
    projectId: string
    initialComments: Comment[]
    isLoggedIn: boolean
    currentUserId?: string
}

export function CommentSection({ projectId, initialComments, isLoggedIn, currentUserId }: CommentSectionProps) {
    const [comments, setComments] = useState(initialComments)
    const [content, setContent] = useState('')
    const [isPending, setIsPending] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!content.trim()) return

        setIsPending(true)

        // Optimistic update
        const optimisticComment = {
            id: `temp-${Date.now()}`,
            content: content.trim(),
            user_id: currentUserId || '',
            created_at: new Date().toISOString(),
            profiles: { id: currentUserId || '', email: 'You', full_name: 'You' }
        }

        setComments(prev => [optimisticComment, ...prev])
        setContent('')

        const result = await addCommentAction(projectId, content)

        setIsPending(false)

        if (result.error) {
            // Remove optimistic comment on error
            setComments(prev => prev.filter(c => c.id !== optimisticComment.id))
            toast.error(result.error)
        } else {
            toast.success('Comment posted!')
            // Replace optimistic with real comment
            if (result.comment) {
                setComments(prev => prev.map(c =>
                    c.id === optimisticComment.id
                        ? { ...result.comment, profiles: optimisticComment.profiles }
                        : c
                ))
            }
        }
    }

    const handleDelete = async (commentId: string) => {
        const result = await deleteCommentAction(commentId)
        if (result.success) {
            setComments(prev => prev.filter(c => c.id !== commentId))
            toast.success('Comment deleted')
        } else {
            toast.error(result.error || 'Failed to delete')
        }
    }

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    return (
        <div className="space-y-6">
            {/* Comment Form */}
            {isLoggedIn ? (
                <form onSubmit={handleSubmit} className="space-y-3">
                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="Share your thoughts on this project..."
                        rows={3}
                        className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-zinc-700 focus:outline-none resize-none transition-colors"
                    />
                    <button
                        type="submit"
                        disabled={isPending || !content.trim()}
                        className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-lg font-bold text-sm hover:bg-zinc-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isPending ? (
                            <Loader2 size={16} className="animate-spin" />
                        ) : (
                            <Send size={16} />
                        )}
                        Post Comment
                    </button>
                </form>
            ) : (
                <div className="bg-zinc-950 border border-zinc-900 rounded-xl p-6 text-center">
                    <p className="text-zinc-400 text-sm mb-3">Sign in to join the discussion</p>
                    <a
                        href="/login"
                        className="inline-flex bg-white text-black px-4 py-2 rounded-lg font-bold text-sm hover:bg-zinc-200 transition-colors"
                    >
                        Sign In
                    </a>
                </div>
            )}

            {/* Comments List */}
            <div className="space-y-4">
                {comments.length === 0 ? (
                    <div className="text-center py-12 text-zinc-500">
                        <p>No comments yet. Be the first to share your thoughts!</p>
                    </div>
                ) : (
                    comments.map((comment) => (
                        <div
                            key={comment.id}
                            className="bg-zinc-950 border border-zinc-900 rounded-xl p-4 group"
                        >
                            <div className="flex items-start gap-3">
                                <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center flex-shrink-0">
                                    {comment.profiles?.avatar_url ? (
                                        <img
                                            src={comment.profiles.avatar_url}
                                            alt=""
                                            className="w-8 h-8 rounded-full object-cover"
                                        />
                                    ) : (
                                        <User size={14} className="text-zinc-500" />
                                    )}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="font-medium text-sm">
                                            {comment.profiles?.full_name || comment.profiles?.email?.split('@')[0] || 'Anonymous'}
                                        </span>
                                        <span className="text-xs text-zinc-600">
                                            {formatDate(comment.created_at)}
                                        </span>
                                    </div>
                                    <p className="text-zinc-300 text-sm">{comment.content}</p>
                                </div>
                                {currentUserId === comment.user_id && (
                                    <button
                                        onClick={() => handleDelete(comment.id)}
                                        className="opacity-0 group-hover:opacity-100 p-1.5 text-zinc-600 hover:text-red-500 transition-all"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}
