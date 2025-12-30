'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { type Project, type Category } from '@/lib/types'

export async function getProjects(): Promise<Project[]> {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()

    const { data: projects, error } = await supabase
        .from('projects')
        .select(`
      *,
      votes:votes(count)
    `)
        .order('created_at', { ascending: false })

    if (error) {
        console.error('Error fetching projects:', error)
        return []
    }

    // Get user's votes if logged in
    let userVotes: Set<string> = new Set()
    if (user) {
        const { data: votes } = await supabase
            .from('votes')
            .select('project_id')
            .eq('user_id', user.id)

        userVotes = new Set(votes?.map(v => v.project_id) || [])
    }

    return (projects || []).map((project) => ({
        id: project.id,
        title: project.title,
        description: project.description,
        github_url: project.github_url,
        demo_url: project.demo_url,
        image_url: project.image_url,
        user_id: project.user_id,
        created_at: project.created_at,
        category: project.category || null,
        vote_count: project.votes?.[0]?.count || 0,
        has_voted: userVotes.has(project.id),
    }))
}

export async function getLeaderboard(): Promise<Project[]> {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    const { data: projects, error } = await supabase
        .from('projects')
        .select(`
      *,
      votes:votes(count)
    `)

    if (error) {
        console.error('Error fetching leaderboard:', error)
        return []
    }

    let userVotes: Set<string> = new Set()
    if (user) {
        const { data: votes } = await supabase
            .from('votes')
            .select('project_id')
            .eq('user_id', user.id)
        userVotes = new Set(votes?.map(v => v.project_id) || [])
    }

    const mapped = (projects || []).map((project) => ({
        id: project.id,
        title: project.title,
        description: project.description,
        github_url: project.github_url,
        demo_url: project.demo_url,
        image_url: project.image_url,
        user_id: project.user_id,
        created_at: project.created_at,
        category: project.category || null,
        vote_count: project.votes?.[0]?.count || 0,
        has_voted: userVotes.has(project.id),
    }))

    // Sort by vote count descending
    return mapped.sort((a, b) => b.vote_count - a.vote_count)
}

export async function getWeeklyWinner(): Promise<Project | null> {
    const supabase = await createClient()

    // Get projects from last week
    const oneWeekAgo = new Date()
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7)

    const { data: projects, error } = await supabase
        .from('projects')
        .select(`
      *,
      votes:votes(count)
    `)
        .gte('created_at', oneWeekAgo.toISOString())

    if (error || !projects?.length) {
        return null
    }

    const mapped = projects.map((project) => ({
        id: project.id,
        title: project.title,
        description: project.description,
        github_url: project.github_url,
        demo_url: project.demo_url,
        image_url: project.image_url,
        user_id: project.user_id,
        created_at: project.created_at,
        category: project.category || null,
        vote_count: project.votes?.[0]?.count || 0,
        has_voted: false,
    }))

    // Return project with most votes
    return mapped.sort((a, b) => b.vote_count - a.vote_count)[0] || null
}

export async function getUserProjects(): Promise<{ projects: Project[]; totalVotes: number }> {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        return { projects: [], totalVotes: 0 }
    }

    const { data: projects, error } = await supabase
        .from('projects')
        .select(`
      *,
      votes:votes(count)
    `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

    if (error) {
        console.error('Error fetching user projects:', error)
        return { projects: [], totalVotes: 0 }
    }

    const mapped = (projects || []).map((project) => ({
        id: project.id,
        title: project.title,
        description: project.description,
        github_url: project.github_url,
        demo_url: project.demo_url,
        image_url: project.image_url,
        user_id: project.user_id,
        created_at: project.created_at,
        category: project.category || null,
        vote_count: project.votes?.[0]?.count || 0,
        has_voted: false,
    }))

    const totalVotes = mapped.reduce((sum, p) => sum + p.vote_count, 0)

    return { projects: mapped, totalVotes }
}

export async function submitProject(formData: FormData): Promise<{ success: boolean; error?: string }> {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        return { success: false, error: 'You must be logged in to submit a project' }
    }

    const title = formData.get('title') as string
    const description = formData.get('description') as string
    const github_url = formData.get('github_url') as string
    const demo_url = formData.get('demo_url') as string | null
    const image_url = formData.get('image_url') as string | null
    const category = formData.get('category') as Category | null

    if (!title || !description || !github_url) {
        return { success: false, error: 'Title, description, and GitHub URL are required' }
    }

    const { error } = await supabase.from('projects').insert({
        title,
        description,
        github_url,
        demo_url: demo_url || null,
        image_url: image_url || null,
        category: category || 'other',
        user_id: user.id,
    })

    if (error) {
        console.error('Error submitting project:', error)
        return { success: false, error: `Database error: ${error.message}` }
    }

    revalidatePath('/')
    revalidatePath('/leaderboard')
    return { success: true }
}

export async function voteForProject(projectId: string): Promise<{ success: boolean; error?: string }> {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        return { success: false, error: 'You must be logged in to vote' }
    }

    const { error } = await supabase.from('votes').insert({
        project_id: projectId,
        user_id: user.id,
    })

    if (error) {
        if (error.code === '23505') {
            return { success: false, error: 'You have already voted for this project' }
        }
        console.error('Error voting:', error)
        return { success: false, error: 'Failed to vote. Please try again.' }
    }

    revalidatePath('/')
    revalidatePath('/leaderboard')
    return { success: true }
}

export async function signOut() {
    const supabase = await createClient()
    await supabase.auth.signOut()
    revalidatePath('/')
}
