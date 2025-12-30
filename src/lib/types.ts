export type Category = 'image_gen' | 'video_gen' | 'llm_app' | 'audio' | 'other'

export const CATEGORIES: { value: Category; label: string }[] = [
    { value: 'image_gen', label: 'Image Gen' },
    { value: 'video_gen', label: 'Video Gen' },
    { value: 'llm_app', label: 'LLM App' },
    { value: 'audio', label: 'Audio' },
    { value: 'other', label: 'Other' },
]

export type Project = {
    id: string
    title: string
    description: string
    github_url: string
    demo_url: string | null
    image_url: string | null
    user_id: string
    created_at: string
    category: Category | null
    vote_count: number
    has_voted: boolean
}
