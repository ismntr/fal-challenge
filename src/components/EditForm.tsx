'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Settings, Github, Globe, Image as ImageIcon, Briefcase, Loader2, Save } from 'lucide-react'
import { updateProjectAction } from '@/app/actions'
import { toast } from 'sonner'

interface EditFormProps {
    project: any
}

export function EditForm({ project }: EditFormProps) {
    const router = useRouter()
    const [isPending, setIsPending] = useState(false)

    async function handleSubmit(formData: FormData) {
        setIsPending(true)

        try {
            const result = await updateProjectAction(formData, project.id)

            if (result.error) {
                toast.error(result.error)
                setIsPending(false)
            } else {
                toast.success('Project updated successfully!')
                router.push('/profile')
                router.refresh()
            }
        } catch (error) {
            console.error('Update error:', error)
            toast.error('An unexpected error occurred')
            setIsPending(false)
        }
    }

    return (
        <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
            <header className="mb-12">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center">
                        <Settings size={20} className="text-black fill-current" />
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight">Edit Project</h1>
                </div>
                <p className="text-zinc-400">
                    Update your submission details. Changes will be reflected across the platform.
                </p>
            </header>

            <form action={handleSubmit} className="space-y-8">
                <div className="space-y-6 bg-zinc-950 border border-zinc-900 p-6 rounded-2xl">
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Project Title</label>
                        <input
                            name="title"
                            defaultValue={project.title}
                            required
                            placeholder="e.g. My Awesome AI App"
                            className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-3 text-sm focus:border-white transition-colors outline-none"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Description</label>
                        <textarea
                            name="description"
                            defaultValue={project.description}
                            required
                            rows={3}
                            placeholder="Briefly explain what your app does and which fal.ai models it uses..."
                            className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-3 text-sm focus:border-white transition-colors outline-none resize-none"
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                                <Briefcase size={12} />
                                Category
                            </label>
                            <select
                                name="category"
                                defaultValue={project.category}
                                required
                                className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-3 text-sm focus:border-white transition-colors outline-none appearance-none"
                            >
                                <option value="Image">Image</option>
                                <option value="Video">Video</option>
                                <option value="Audio">Audio</option>
                                <option value="LLM">LLM</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                                <ImageIcon size={12} />
                                Preview Image URL
                            </label>
                            <input
                                name="image_url"
                                defaultValue={project.image_url || ''}
                                placeholder="https://..."
                                className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-3 text-sm focus:border-white transition-colors outline-none"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                                <Github size={12} />
                                GitHub URL
                            </label>
                            <input
                                name="github_url"
                                defaultValue={project.github_url || ''}
                                placeholder="https://github.com/..."
                                className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-3 text-sm focus:border-white transition-colors outline-none"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                                <Globe size={12} />
                                Demo URL (Optional)
                            </label>
                            <input
                                name="demo_url"
                                defaultValue={project.demo_url || ''}
                                placeholder="https://..."
                                className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-3 text-sm focus:border-white transition-colors outline-none"
                            />
                        </div>
                    </div>
                </div>

                <div className="flex gap-4">
                    <button
                        type="button"
                        onClick={() => router.back()}
                        className="flex-1 bg-zinc-900 text-white font-bold py-4 rounded-xl hover:bg-zinc-800 transition-colors uppercase tracking-widest text-sm"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={isPending}
                        className="flex-[2] bg-white text-black font-bold py-4 rounded-xl hover:bg-zinc-200 transition-colors uppercase tracking-widest text-sm shadow-2xl shadow-white/5 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isPending ? (
                            <Loader2 size={16} className="animate-spin" />
                        ) : (
                            <>
                                <Save size={16} />
                                Save Changes
                            </>
                        )}
                    </button>
                </div>
            </form>
        </main>
    )
}
