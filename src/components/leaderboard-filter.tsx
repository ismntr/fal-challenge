'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { cn } from '@/lib/utils'

export function LeaderboardFilter() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const time = searchParams.get('time') || 'weekly'

    const handleTimeChange = (newTime: string) => {
        const params = new URLSearchParams(searchParams.toString())
        if (newTime === 'weekly') {
            params.delete('time')
        } else {
            params.set('time', newTime)
        }
        router.push(`/leaderboard?${params.toString()}`, { scroll: false })
    }

    return (
        <div className="flex bg-zinc-900/50 border border-zinc-800 p-1 rounded-full backdrop-blur-sm self-start">
            <button
                onClick={() => handleTimeChange('weekly')}
                className={cn(
                    "px-6 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all",
                    time === 'weekly'
                        ? "bg-white text-black shadow-lg"
                        : "text-zinc-500 hover:text-zinc-300"
                )}
            >
                This Week
            </button>
            <button
                onClick={() => handleTimeChange('all')}
                className={cn(
                    "px-6 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all",
                    time === 'all'
                        ? "bg-white text-black shadow-lg"
                        : "text-zinc-500 hover:text-zinc-300"
                )}
            >
                All Time
            </button>
        </div>
    )
}
