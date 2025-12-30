'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { submitProject } from '@/app/actions'
import { CATEGORIES } from '@/lib/types'
import { useToast } from '@/components/ToastProvider'

export default function SubmitPage() {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const router = useRouter()
    const { showToast } = useToast()

    const handleSubmit = async (formData: FormData) => {
        setIsSubmitting(true)

        const result = await submitProject(formData)

        if (result.success) {
            showToast('Project submitted successfully!', 'success')
            router.push('/')
        } else {
            showToast(result.error || 'Failed to submit project', 'error')
        }

        setIsSubmitting(false)
    }

    return (
        <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto">
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-bold gradient-text mb-3">
                        Submit Your Project
                    </h1>
                    <p className="text-muted">
                        Share your AI creation with the community
                    </p>
                </div>

                <form action={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium text-foreground mb-2">
                            Project Title <span className="text-red-400">*</span>
                        </label>
                        <input
                            type="text"
                            id="title"
                            name="title"
                            required
                            placeholder="My Awesome AI Project"
                            className="w-full px-4 py-3 bg-card border border-border rounded-xl text-foreground placeholder:text-muted focus:border-accent transition-colors"
                        />
                    </div>

                    <div>
                        <label htmlFor="category" className="block text-sm font-medium text-foreground mb-2">
                            Category <span className="text-red-400">*</span>
                        </label>
                        <select
                            id="category"
                            name="category"
                            required
                            className="w-full px-4 py-3 bg-card border border-border rounded-xl text-foreground focus:border-accent transition-colors appearance-none cursor-pointer"
                            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2371717a'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '20px' }}
                        >
                            <option value="" disabled>Select a category</option>
                            {CATEGORIES.map(cat => (
                                <option key={cat.value} value={cat.value}>{cat.label}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label htmlFor="description" className="block text-sm font-medium text-foreground mb-2">
                            Description <span className="text-red-400">*</span>
                        </label>
                        <textarea
                            id="description"
                            name="description"
                            required
                            rows={4}
                            placeholder="Tell us about your project, what problem it solves, and how you built it..."
                            className="w-full px-4 py-3 bg-card border border-border rounded-xl text-foreground placeholder:text-muted focus:border-accent transition-colors resize-none"
                        />
                    </div>

                    <div>
                        <label htmlFor="github_url" className="block text-sm font-medium text-foreground mb-2">
                            GitHub URL <span className="text-red-400">*</span>
                        </label>
                        <input
                            type="url"
                            id="github_url"
                            name="github_url"
                            required
                            placeholder="https://github.com/username/project"
                            className="w-full px-4 py-3 bg-card border border-border rounded-xl text-foreground placeholder:text-muted focus:border-accent transition-colors"
                        />
                    </div>

                    <div>
                        <label htmlFor="demo_url" className="block text-sm font-medium text-foreground mb-2">
                            Demo URL <span className="text-muted">(optional)</span>
                        </label>
                        <input
                            type="url"
                            id="demo_url"
                            name="demo_url"
                            placeholder="https://my-project.vercel.app"
                            className="w-full px-4 py-3 bg-card border border-border rounded-xl text-foreground placeholder:text-muted focus:border-accent transition-colors"
                        />
                    </div>

                    <div>
                        <label htmlFor="image_url" className="block text-sm font-medium text-foreground mb-2">
                            Cover Image URL <span className="text-muted">(optional)</span>
                        </label>
                        <input
                            type="url"
                            id="image_url"
                            name="image_url"
                            placeholder="https://example.com/screenshot.png"
                            className="w-full px-4 py-3 bg-card border border-border rounded-xl text-foreground placeholder:text-muted focus:border-accent transition-colors"
                        />
                        <p className="mt-2 text-xs text-muted">
                            Tip: Use a direct image URL for best results
                        </p>
                    </div>

                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full btn-primary py-4 rounded-xl font-semibold text-white disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                        >
                            {isSubmitting ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                    </svg>
                                    Submitting...
                                </span>
                            ) : (
                                'Submit Project'
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
