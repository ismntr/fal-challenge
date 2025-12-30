'use client'

import { useState } from 'react'
import { ProjectCard } from '@/components/ProjectCard'
import { deleteProjectAction } from '@/app/actions'
import { toast } from 'sonner'
import { Award } from 'lucide-react'

interface ProfileProjectsProps {
    initialProjects: any[]
}

export function ProfileProjects({ initialProjects }: ProfileProjectsProps) {
    const [projects, setProjects] = useState(initialProjects)

    const handleDelete = async (id: string) => {
        const result = await deleteProjectAction(id)
        if (result.success) {
            setProjects(prev => prev.filter(p => p.id !== id))
            toast.success('Project deleted successfully')
        } else {
            toast.error(result.error || 'Failed to delete project')
        }
    }

    if (projects.length === 0) {
        return (
            <div className="text-center py-24 bg-zinc-950/50 border-2 border-dashed border-zinc-900 rounded-3xl">
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-zinc-900 flex items-center justify-center text-zinc-700">
                    <Award size={32} />
                </div>
                <h3 className="text-lg font-bold text-zinc-300 mb-2">No projects yet</h3>
                <p className="text-zinc-500 text-sm mb-8 max-w-xs mx-auto">You haven't submitted any projects to the competition yet. Ready to build something amazing?</p>
                <a
                    href="/submit"
                    className="inline-flex bg-white text-black px-8 py-3 rounded-full font-black text-xs uppercase tracking-widest hover:bg-zinc-200 transition-all hover:scale-105"
                >
                    Submit Your First Project
                </a>
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {projects.map((project: any) => (
                <ProjectCard
                    key={project.id}
                    project={project}
                    isLoggedIn={true}
                    isOwner={true}
                    onDelete={handleDelete}
                />
            ))}
        </div>
    )
}
