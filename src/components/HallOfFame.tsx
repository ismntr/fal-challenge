import { type Project } from '@/app/actions'

interface HallOfFameProps {
    winner: Project | null
}

export function HallOfFame({ winner }: HallOfFameProps) {
    if (!winner) return null

    return (
        <section className="mb-12">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-yellow-500/10 via-amber-500/10 to-orange-500/10 border border-yellow-500/20 p-6 sm:p-8">
                {/* Decorative elements */}
                <div className="absolute top-0 left-0 w-32 h-32 bg-yellow-500/20 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-orange-500/20 rounded-full blur-3xl" />

                <div className="relative flex flex-col sm:flex-row items-center gap-6">
                    {/* Trophy */}
                    <div className="shrink-0 w-20 h-20 rounded-2xl bg-gradient-to-br from-yellow-400 to-amber-600 flex items-center justify-center text-4xl shadow-lg">
                        🏆
                    </div>

                    {/* Content */}
                    <div className="flex-1 text-center sm:text-left">
                        <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                            <span className="px-2 py-0.5 bg-yellow-500/20 text-yellow-400 text-xs font-medium rounded-full border border-yellow-500/30">
                                Weekly Winner
                            </span>
                        </div>
                        <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-1">
                            {winner.title}
                        </h2>
                        <p className="text-sm text-muted line-clamp-2 mb-3">
                            {winner.description}
                        </p>
                        <div className="flex items-center justify-center sm:justify-start gap-4 text-sm">
                            <span className="flex items-center gap-1 text-yellow-400">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                </svg>
                                {winner.vote_count} votes
                            </span>
                            <a
                                href={winner.github_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted hover:text-foreground transition-colors"
                            >
                                View on GitHub →
                            </a>
                        </div>
                    </div>

                    {/* Image */}
                    {winner.image_url && (
                        <div className="shrink-0 w-32 h-20 rounded-xl overflow-hidden bg-zinc-900 hidden lg:block">
                            <img
                                src={winner.image_url}
                                alt={winner.title}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}
