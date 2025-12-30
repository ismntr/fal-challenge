import { FeedbackForm } from './FeedbackForm'

export function Footer() {
    return (
        <footer className="border-t border-zinc-900 bg-black py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex flex-col sm:flex-row items-center gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-md bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                            <span className="text-white font-black text-[8px]">FA</span>
                        </div>
                        <span className="text-sm font-bold text-white">
                            <span className="font-black">FAL</span><span className="font-light text-zinc-400">anca</span>
                        </span>
                    </div>
                    <span className="text-sm text-zinc-600 hidden sm:inline">•</span>
                    <p className="text-sm text-zinc-500">
                        Build with vibes, ship with style ✨
                    </p>
                </div>

                <div className="flex items-center gap-6">
                    <span className="text-xs text-zinc-600">
                        © {new Date().getFullYear()} Vibe Coding Community
                    </span>
                    <FeedbackForm />
                </div>
            </div>
        </footer>
    )
}
