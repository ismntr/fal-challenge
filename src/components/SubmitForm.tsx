'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Rocket, Github, Globe, Image as ImageIcon, Loader2, X, Plus, Sparkles, Link2, Layers } from 'lucide-react'
import { submitProjectAction } from '@/app/actions'
import { toast } from 'sonner'
import { Celebration } from './Celebration'

const SUGGESTED_TOOLS = [
    'Next.js', 'React', 'Vue', 'Svelte', 'TypeScript', 'Python',
    'OpenAI', 'Claude', 'Gemini', 'Fal.ai', 'Stable Diffusion', 'Midjourney',
    'Cursor', 'Copilot', 'V0', 'Bolt', 'Supabase', 'Vercel', 'Tailwind CSS'
]

export function SubmitForm() {
    const router = useRouter()
    const [isPending, setIsPending] = useState(false)
    const [showCelebration, setShowCelebration] = useState(false)
    const [tools, setTools] = useState<string[]>([])
    const [toolInput, setToolInput] = useState('')
    const [showSuggestions, setShowSuggestions] = useState(false)

    const addTool = (tool: string) => {
        const trimmed = tool.trim()
        if (trimmed && !tools.includes(trimmed)) {
            setTools([...tools, trimmed])
        }
        setToolInput('')
        setShowSuggestions(false)
    }

    const removeTool = (tool: string) => {
        setTools(tools.filter(t => t !== tool))
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            e.preventDefault()
            if (toolInput.trim()) {
                addTool(toolInput)
            }
        }
    }

    const filteredSuggestions = SUGGESTED_TOOLS.filter(
        t => t.toLowerCase().includes(toolInput.toLowerCase()) && !tools.includes(t)
    )

    async function handleSubmit(formData: FormData) {
        setIsPending(true)

        // Add tools array to form data
        tools.forEach((tool, index) => {
            formData.append(`tools[${index}]`, tool)
        })

        try {
            const result = await submitProjectAction(formData)

            if (result && (result as any).error) {
                toast.error((result as any).error)
                setIsPending(false)
            } else {
                setShowCelebration(true)
                toast.success('Project deployed successfully!')

                setTimeout(() => {
                    router.push('/')
                    router.refresh()
                }, 3000)
            }
        } catch (error) {
            console.error('Submission error:', error)
            toast.error('An unexpected error occurred')
            setIsPending(false)
        }
    }

    return (
        <main className="min-h-screen bg-zinc-950 pt-24 pb-20 px-4 sm:px-6">
            {showCelebration && <Celebration />}

            <div className="max-w-2xl mx-auto">
                {/* Header */}
                <header className="mb-10 text-center">
                    <div className="inline-flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 via-purple-500 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-purple-500/25">
                            <Sparkles size={24} className="text-white" />
                        </div>
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-semibold text-zinc-50 tracking-tight mb-3">
                        Submit Your Project
                    </h1>
                    <p className="text-zinc-400 text-lg max-w-md mx-auto mb-6">
                        Share your vibe-coded masterpiece with the community
                    </p>

                    {/* UX Tip */}
                    <div className="inline-flex items-center gap-3 px-4 py-3 rounded-xl bg-amber-500/5 border border-amber-500/20 max-w-lg">
                        <span className="text-xl">💡</span>
                        <p className="text-sm text-amber-200/80 text-left">
                            Your project will be reviewed and voted on by the community.
                            <span className="text-amber-300 font-medium"> A great title and description</span> will help you rank higher.
                        </p>
                    </div>
                </header>

                {/* Form Card */}
                <form action={handleSubmit} className="space-y-6">
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl overflow-hidden">

                        {/* Project Details Section */}
                        <div className="p-6 sm:p-8 space-y-6 border-b border-zinc-800/50">
                            <div className="flex items-center gap-2 mb-2">
                                <Layers size={16} className="text-zinc-500" />
                                <h2 className="text-sm font-medium text-zinc-400">Project Details</h2>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-zinc-400">
                                    Project title
                                </label>
                                <input
                                    name="title"
                                    required
                                    placeholder="e.g. AI Image Generator"
                                    className="w-full bg-black/40 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-100 placeholder:text-zinc-600 focus:ring-2 focus:ring-zinc-700 focus:border-zinc-600 focus:outline-none transition-all"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-zinc-400">
                                    Description
                                </label>
                                <textarea
                                    name="description"
                                    required
                                    rows={4}
                                    placeholder="What does your project do? What makes it special?"
                                    className="w-full bg-black/40 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-100 placeholder:text-zinc-600 focus:ring-2 focus:ring-zinc-700 focus:border-zinc-600 focus:outline-none transition-all resize-none"
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-zinc-400">
                                        Category
                                    </label>
                                    <select
                                        name="category"
                                        required
                                        className="w-full bg-black/40 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-100 focus:ring-2 focus:ring-zinc-700 focus:border-zinc-600 focus:outline-none transition-all appearance-none cursor-pointer"
                                    >
                                        <option value="Image">🖼️ Image</option>
                                        <option value="Video">🎬 Video</option>
                                        <option value="Audio">🎵 Audio</option>
                                        <option value="LLM">🤖 LLM</option>
                                        <option value="Other">✨ Other</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-zinc-400 flex items-center gap-2">
                                        <ImageIcon size={14} className="text-zinc-500" />
                                        Preview image URL
                                    </label>
                                    <input
                                        name="image_url"
                                        placeholder="https://..."
                                        className="w-full bg-black/40 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-100 placeholder:text-zinc-600 focus:ring-2 focus:ring-zinc-700 focus:border-zinc-600 focus:outline-none transition-all"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Tech Stack Section */}
                        <div className="p-6 sm:p-8 space-y-4 border-b border-zinc-800/50 bg-zinc-900/50">
                            <div className="flex items-center gap-2">
                                <div className="w-6 h-6 rounded-md bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 flex items-center justify-center">
                                    <Sparkles size={12} className="text-violet-400" />
                                </div>
                                <h2 className="text-sm font-medium text-zinc-400">Tech Stack</h2>
                            </div>

                            {/* Selected Tools */}
                            {tools.length > 0 && (
                                <div className="flex flex-wrap gap-2">
                                    {tools.map((tool) => (
                                        <span
                                            key={tool}
                                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-sm font-medium"
                                        >
                                            {tool}
                                            <button
                                                type="button"
                                                onClick={() => removeTool(tool)}
                                                className="hover:text-white transition-colors ml-0.5"
                                            >
                                                <X size={14} />
                                            </button>
                                        </span>
                                    ))}
                                </div>
                            )}

                            {/* Input with suggestions */}
                            <div className="relative">
                                <input
                                    type="text"
                                    value={toolInput}
                                    onChange={(e) => {
                                        setToolInput(e.target.value)
                                        setShowSuggestions(true)
                                    }}
                                    onFocus={() => setShowSuggestions(true)}
                                    onKeyDown={handleKeyDown}
                                    placeholder="Add technologies (e.g. Next.js, OpenAI, Cursor)"
                                    className="w-full bg-black/40 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-100 placeholder:text-zinc-600 focus:ring-2 focus:ring-zinc-700 focus:border-zinc-600 focus:outline-none transition-all"
                                />

                                {/* Suggestions dropdown */}
                                {showSuggestions && toolInput && filteredSuggestions.length > 0 && (
                                    <div className="absolute z-10 w-full mt-2 bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden shadow-2xl">
                                        {filteredSuggestions.slice(0, 5).map((suggestion) => (
                                            <button
                                                key={suggestion}
                                                type="button"
                                                onClick={() => addTool(suggestion)}
                                                className="w-full px-4 py-2.5 text-left text-sm text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors flex items-center gap-2"
                                            >
                                                <Plus size={14} className="text-zinc-500" />
                                                {suggestion}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                            <p className="text-xs text-zinc-600">
                                Press <kbd className="px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400 font-mono text-[10px]">Enter</kbd> to add custom tools
                            </p>

                            {/* Hidden inputs for tools */}
                            {tools.map((tool) => (
                                <input key={tool} type="hidden" name="tools" value={tool} />
                            ))}
                        </div>

                        {/* Links Section */}
                        <div className="p-6 sm:p-8 space-y-6">
                            <div className="flex items-center gap-2 mb-2">
                                <Link2 size={16} className="text-zinc-500" />
                                <h2 className="text-sm font-medium text-zinc-400">Project Links</h2>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-zinc-400 flex items-center gap-2">
                                        <Github size={14} className="text-zinc-500" />
                                        GitHub repository
                                    </label>
                                    <input
                                        name="github_url"
                                        placeholder="https://github.com/..."
                                        className="w-full bg-black/40 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-100 placeholder:text-zinc-600 focus:ring-2 focus:ring-zinc-700 focus:border-zinc-600 focus:outline-none transition-all"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-zinc-400 flex items-center gap-2">
                                        <Globe size={14} className="text-zinc-500" />
                                        Live demo URL
                                    </label>
                                    <input
                                        name="demo_url"
                                        placeholder="https://..."
                                        className="w-full bg-black/40 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-100 placeholder:text-zinc-600 focus:ring-2 focus:ring-zinc-700 focus:border-zinc-600 focus:outline-none transition-all"
                                    />
                                </div>
                            </div>

                            <p className="text-xs text-zinc-600">
                                At least one link (GitHub or Demo) is required
                            </p>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={isPending}
                        className="w-full bg-white text-black font-semibold py-4 rounded-xl hover:bg-zinc-100 transition-all text-sm shadow-2xl shadow-white/10 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group"
                    >
                        {isPending ? (
                            <Loader2 size={18} className="animate-spin" />
                        ) : (
                            <>
                                <Rocket size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                Publish Project
                            </>
                        )}
                    </button>
                </form>
            </div>
        </main>
    )
}
