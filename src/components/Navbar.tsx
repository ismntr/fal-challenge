import Link from 'next/link'
import { createClient } from '@/utils/supabase/server'
import { Plus } from 'lucide-react'
import { UserMenu } from './UserMenu'

export async function Navbar() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-800 bg-black/50 backdrop-blur-xl">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center gap-8">
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center group-hover:scale-105 transition-transform shadow-lg shadow-indigo-500/20">
                                <span className="text-white font-black text-xs">FA</span>
                            </div>
                            <span className="text-sm tracking-tight text-white uppercase">
                                <span className="font-black">FAL</span><span className="font-light text-zinc-400">anca</span>
                            </span>
                            <span className="px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[8px] font-black text-zinc-500 uppercase tracking-tighter">
                                Beta
                            </span>
                        </Link>

                        <div className="flex items-center gap-4 sm:gap-8">
                            <Link href="/" className="group flex flex-col items-center gap-1">
                                <span className="text-[10px] sm:text-xs font-bold text-white uppercase tracking-widest sm:group-hover:text-white transition-colors">
                                    <span className="hidden sm:inline">Explore</span>
                                    <span className="sm:hidden text-lg">🖼️</span>
                                </span>
                                <div className="h-0.5 w-0 sm:group-hover:w-full bg-white transition-all duration-300" />
                            </Link>
                            <Link href="/leaderboard" className="group flex flex-col items-center gap-1">
                                <span className="text-[10px] sm:text-xs font-bold text-zinc-400 uppercase tracking-widest group-hover:text-white transition-colors">
                                    <span className="hidden sm:inline">Top Vibes</span>
                                    <span className="sm:hidden text-lg">🏆</span>
                                </span>
                                <div className="h-0.5 w-0 group-hover:w-full bg-white transition-all duration-300" />
                            </Link>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        {user ? (
                            <>
                                <Link
                                    href="/submit"
                                    className="flex items-center gap-1.5 bg-white text-black px-3 py-1.5 rounded-md text-xs font-bold hover:bg-zinc-200 transition-colors uppercase tracking-tighter"
                                >
                                    <Plus size={14} strokeWidth={3} />
                                    Submit
                                </Link>
                                <UserMenu user={user as any} />
                            </>
                        ) : (
                            <Link
                                href="/login"
                                className="bg-white text-black px-4 py-1.5 rounded-md text-xs font-bold hover:bg-zinc-200 transition-all uppercase tracking-widest"
                            >
                                Sign In
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    )
}
