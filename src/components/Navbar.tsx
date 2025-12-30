import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { signOut } from '@/app/actions'

export async function Navbar() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <Link href="/" className="flex items-center gap-2">
                        <span className="text-xl font-bold gradient-text">Fal-Build Weekly</span>
                    </Link>

                    <div className="flex items-center gap-4">
                        {user ? (
                            <>
                                <Link
                                    href="/leaderboard"
                                    className="px-4 py-2 rounded-lg font-medium text-sm text-muted hover:text-foreground transition-colors hidden sm:block"
                                >
                                    Leaderboard
                                </Link>
                                <Link
                                    href="/submit"
                                    className="btn-primary px-5 py-2 rounded-lg font-medium text-white text-sm"
                                >
                                    Submit Project
                                </Link>
                                <div className="relative group">
                                    <button className="flex items-center gap-2">
                                        {user.user_metadata?.avatar_url ? (
                                            <img
                                                src={user.user_metadata.avatar_url}
                                                alt="Avatar"
                                                className="w-9 h-9 rounded-full ring-2 ring-white/10"
                                            />
                                        ) : (
                                            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-medium text-sm">
                                                {user.email?.charAt(0).toUpperCase()}
                                            </div>
                                        )}
                                    </button>
                                    <div className="absolute right-0 top-full mt-2 w-48 py-2 bg-card border border-border rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                                        <div className="px-4 py-2 border-b border-border">
                                            <p className="text-sm font-medium text-foreground truncate">
                                                {user.user_metadata?.full_name || user.email}
                                            </p>
                                            <p className="text-xs text-muted truncate">{user.email}</p>
                                        </div>
                                        <Link
                                            href="/profile"
                                            className="block px-4 py-2 text-sm text-foreground hover:bg-white/5 transition-colors"
                                        >
                                            My Profile
                                        </Link>
                                        <Link
                                            href="/leaderboard"
                                            className="block px-4 py-2 text-sm text-foreground hover:bg-white/5 transition-colors sm:hidden"
                                        >
                                            Leaderboard
                                        </Link>
                                        <form action={signOut}>
                                            <button
                                                type="submit"
                                                className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-white/5 transition-colors"
                                            >
                                                Sign out
                                            </button>
                                        </form>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <Link
                                href="/login"
                                className="px-5 py-2 rounded-lg font-medium text-sm bg-white/10 hover:bg-white/20 transition-colors"
                            >
                                Sign in
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    )
}
