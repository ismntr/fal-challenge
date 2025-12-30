'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ProjectCard } from '@/components/ProjectCard'
import type { Project } from '@/lib/types'

interface ProjectGalleryProps {
    projects: Project[]
    isLoggedIn: boolean
}

type SortOption = 'newest' | 'votes'

export function ProjectGallery({ projects, isLoggedIn }: ProjectGalleryProps) {
    const [search, setSearch] = useState('')
    const [sortBy, setSortBy] = useState<SortOption>('newest')

    const filteredProjects = useMemo(() => {
        let result = [...projects]

        // Filter by search
        if (search.trim()) {
            const searchLower = search.toLowerCase()
            result = result.filter(p =>
                p.title.toLowerCase().includes(searchLower) ||
                p.description.toLowerCase().includes(searchLower)
            )
        }

        // Sort
        if (sortBy === 'votes') {
            result.sort((a, b) => b.vote_count - a.vote_count)
        } else {
            result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        }

        return result
    }, [projects, search, sortBy])

    return (
        <div>
            {/* Search and Filter Bar */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <div className="relative flex-1">
                    <svg
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input
                        type="text"
                        placeholder="Search projects..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-card border border-border rounded-xl text-foreground placeholder:text-muted focus:border-accent transition-colors"
                    />
                </div>

                <div className="flex rounded-xl border border-border overflow-hidden">
                    <button
                        onClick={() => setSortBy('newest')}
                        className={`px-4 py-3 text-sm font-medium transition-colors ${sortBy === 'newest'
                            ? 'bg-accent text-white'
                            : 'bg-card text-muted hover:text-foreground'
                            }`}
                    >
                        Newest
                    </button>
                    <button
                        onClick={() => setSortBy('votes')}
                        className={`px-4 py-3 text-sm font-medium transition-colors ${sortBy === 'votes'
                            ? 'bg-accent text-white'
                            : 'bg-card text-muted hover:text-foreground'
                            }`}
                    >
                        Most Voted
                    </button>
                </div>
            </div>

            {/* Results Count */}
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-foreground">
                    {search ? 'Search Results' : 'Latest Projects'}
                </h2>
                <span className="text-sm text-muted">
                    {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
                </span>
            </div>

            {/* Grid */}
            {filteredProjects.length > 0 ? (
                <motion.div
                    layout
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                isLoggedIn={isLoggedIn}
                            />
                        ))}
                    </AnimatePresence>
                </motion.div>
            ) : (
                <div className="text-center py-20">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-zinc-800 flex items-center justify-center">
                        <svg className="w-8 h-8 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                    <p className="text-muted">No projects found matching &quot;{search}&quot;</p>
                </div>
            )}
        </div>
    )
}
