'use client'

import { useState, useOptimistic, startTransition } from 'react'
import { voteAction } from '@/app/actions'
import { toast } from 'sonner'
import { ArrowUp } from 'lucide-react'
import { cn } from '@/lib/utils'

interface VoteButtonProps {
    projectId: string
    initialCount: number
    hasVoted: boolean
    isLoggedIn: boolean
    size?: 'sm' | 'lg'
}

export function VoteButton({ projectId, initialCount, hasVoted, isLoggedIn, size = 'lg' }: VoteButtonProps) {
    const [optimisticVote, addOptimisticVote] = useOptimistic(
        { count: initialCount, voted: hasVoted },
        (state, _) => ({
            count: state.voted ? state.count : state.count + 1,
            voted: true
        })
    )

    const handleVote = async () => {
        if (!isLoggedIn) {
            toast.error('Please sign in to vote')
            return
        }

        if (optimisticVote.voted) {
            toast.error('You already voted for this project')
            return
        }

        startTransition(() => {
            addOptimisticVote(null)
        })

        const result = await voteAction(projectId)

        if (result.error) {
            toast.error(result.error)
        } else {
            toast.success('Vote recorded!')
        }
    }

    if (size === 'sm') {
        return (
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
        )
    }

    return (
        <button
            onClick={handleVote}
            className={cn(
                "flex flex-col items-center gap-1 px-6 py-3 rounded-xl font-bold transition-all",
                optimisticVote.voted
                    ? "bg-white text-black"
                    : "bg-zinc-900 border border-zinc-800 text-white hover:bg-zinc-800"
            )}
        >
            <ArrowUp size={24} className={cn(optimisticVote.voted ? "fill-current" : "")} />
            <span className="text-2xl font-black">{optimisticVote.count}</span>
            <span className="text-[10px] uppercase tracking-widest opacity-60">Votes</span>
        </button>
    )
}
