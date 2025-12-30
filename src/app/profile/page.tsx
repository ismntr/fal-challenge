import { getUserProjects } from '@/app/actions'
import { createClient } from '@/lib/supabase/server'
import { ProjectCard } from '@/components/ProjectCard'
import { redirect } from 'next/navigation'

export default async function ProfilePage() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect('/login')
    }

    const { projects, totalVotes } = await getUserProjects()

    return (
        <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                {/* Profile Header */}
                <div className="bg-card border border-border rounded-2xl p-8 mb-8">
                    <div className="flex items-center gap-6">
                        {user.user_metadata?.avatar_url ? (
                            <img
                                src={user.user_metadata.avatar_url}
                                alt="Avatar"
                                className="w-20 h-20 rounded-full ring-4 ring-accent/30"
                            />
                        ) : (
                            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-3xl font-bold text-white">
                                {user.email?.charAt(0).toUpperCase()}
                            </div>
                        )}

                        <div className="flex-1">
                            <h1 className="text-2xl font-bold text-foreground">
                                {user.user_metadata?.full_name || user.user_metadata?.name || user.email?.split('@')[0]}
                            </h1>
                            <p className="text-muted">{user.email}</p>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-4 mt-8">
                        <div className="bg-background rounded-xl p-4 text-center">
                            <div className="text-3xl font-bold gradient-text">{projects.length}</div>
                            <div className="text-sm text-muted">Projects Submitted</div>
                        </div>
                        <div className="bg-background rounded-xl p-4 text-center">
                            <div className="text-3xl font-bold gradient-text">{totalVotes}</div>
                            <div className="text-sm text-muted">Total Votes Received</div>
                        </div>
                    </div>
                </div>

                {/* User's Projects */}
                <h2 className="text-xl font-bold text-foreground mb-6">Your Projects</h2>

                {projects.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {projects.map((project) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                isLoggedIn={true}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16 bg-card border border-border rounded-2xl">
                        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-zinc-800 flex items-center justify-center">
                            <svg className="w-8 h-8 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                            </svg>
                        </div>
                        <p className="text-muted mb-4">You haven&apos;t submitted any projects yet</p>
                        <a
                            href="/submit"
                            className="inline-flex btn-primary px-6 py-2 rounded-lg font-medium text-white"
                        >
                            Submit Your First Project
                        </a>
                    </div>
                )}
            </div>
        </div>
    )
}
