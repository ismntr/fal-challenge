'use client'

import { motion } from 'framer-motion'
import { Trophy, ExternalLink } from 'lucide-react'
import { useState } from 'react'

export function WinnerBanner({ project }: { project: any }) {
    const [imgSrc, setImgSrc] = useState(project.image_url || "/placeholder-project.png")
    if (!project) return null

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative mb-16 group"
        >
            <div className="absolute -inset-1 bg-gradient-to-r from-yellow-500 via-white to-yellow-500 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative bg-zinc-950 border border-yellow-500/30 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center gap-8 overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                    <Trophy size={160} />
                </div>

                <div className="shrink-0 relative">
                    <div className="absolute -inset-2 bg-yellow-500/20 blur-xl rounded-full"></div>
                    {imgSrc && imgSrc !== "/placeholder-project.png" ? (
                        <img
                            src={imgSrc}
                            alt={project.title}
                            onError={() => setImgSrc("")}
                            className="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl object-cover border-2 border-yellow-500/50 relative z-10 bg-zinc-900"
                        />
                    ) : (
                        <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl flex items-center justify-center border-2 border-yellow-500/50 relative z-10 bg-zinc-900 overflow-hidden">
                            <Trophy size={64} className="text-yellow-500/20" />
                        </div>
                    )}
                    <div className="absolute -top-3 -right-3 bg-yellow-500 text-black p-2 rounded-xl border-4 border-zinc-950 z-20">
                        <Trophy size={20} />
                    </div>
                </div>

                <div className="flex-1 text-center md:text-left">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-[10px] font-black uppercase tracking-widest mb-4">
                        Weekly Champion
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2 tracking-tight">
                        {project.title}
                    </h2>
                    <p className="text-zinc-400 text-sm sm:text-base max-w-xl mb-6 line-clamp-2">
                        {project.description}
                    </p>
                    <div className="flex flex-wrap justify-center md:justify-start gap-4">
                        <a
                            href={project.demo_url}
                            target="_blank"
                            className="bg-white text-black px-6 py-2 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-zinc-200 transition-all flex items-center gap-2"
                        >
                            View Project <ExternalLink size={14} />
                        </a>
                        <div className="px-6 py-2 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 font-mono text-xs flex items-center gap-2">
                            <span className="text-yellow-500">★</span> {project.vote_count} Votes
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    )
}
