import { getUserProjects } from '@/app/actions'
import { createClient } from '@/utils/supabase/server'
import { ProfileProjects } from '@/components/ProfileProjects'
import { redirect } from 'next/navigation'
import { User, Award, Layers } from 'lucide-react'

export default async function ProfilePage() {
    const supabase = (await createClient()) as any
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect('/login')
    }

    const { projects, totalVotes } = await getUserProjects()

    return (
        <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black pt-32 pb-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                {/* Profile Header */}
                <div className="bg-zinc-950 border border-zinc-900 rounded-3xl p-8 mb-12 shadow-2xl shadow-white/5">
                    <div className="flex flex-col sm:flex-row items-center gap-8">
                        <div className="relative">
                            {user.user_metadata?.avatar_url ? (
                                <img
                                    src={user.user_metadata.avatar_url}
                                    alt="Avatar"
                                    className="w-24 h-24 rounded-full border-2 border-zinc-800 object-cover shadow-2xl shadow-indigo-500/20"
                                />
                            ) : (
                                <div className="w-24 h-24 rounded-full bg-zinc-900 border-2 border-zinc-800 flex items-center justify-center text-4xl font-bold text-zinc-500">
                                    <User size={40} />
                                </div>
                            )}
                            <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-white flex items-center justify-center text-black border-4 border-zinc-950">
                                <Award size={16} />
                            </div>
                        </div>

                        <div className="flex-1 text-center sm:text-left">
                            <h1 className="text-3xl font-bold tracking-tight text-white mb-1">
                                {user.user_metadata?.full_name || user.user_metadata?.name || user.email?.split('@')[0]}
                            </h1>
                            <p className="text-zinc-500 font-mono text-sm">{user.email}</p>
                        </div>

                        <div className="flex gap-4">
                            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4 min-w-[120px] text-center backdrop-blur-sm">
                                <div className="text-2xl font-bold text-white mb-1">{projects.length}</div>
                                <div className="text-[10px] text-zinc-500 uppercase font-black tracking-widest">Projects</div>
                            </div>
                            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4 min-w-[120px] text-center backdrop-blur-sm">
                                <div className="text-2xl font-bold text-white mb-1">{totalVotes}</div>
                                <div className="text-[10px] text-zinc-500 uppercase font-black tracking-widest">Votes</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* User's Projects */}
                <div className="flex items-center gap-3 mb-8">
                    <Layers size={20} className="text-zinc-500" />
                    <h2 className="text-xl font-bold text-white uppercase tracking-tighter">Your Submissions</h2>
                </div>

                <ProfileProjects initialProjects={projects} />
            </div>
        </div>
    )
}
