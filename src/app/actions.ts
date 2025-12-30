'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { Database } from '@/lib/database.types'

export type Project = Database['public']['Tables']['projects']['Row'] & {
    vote_count: number
    has_voted: boolean
}

export async function fetchProjects(category?: string) {
    const supabase = (await createClient()) as any
    const { data: { user } } = await supabase.auth.getUser()

    let query = supabase
        .from('projects')
        .select(`
      *,
      votes:votes(count),
      comments:comments(count)
    `)
        .order('created_at', { ascending: false })

    if (category && category !== 'All') {
        query = query.eq('category', category)
    }

    const { data: projects, error } = await query

    if (error) {
        console.error('Error fetching projects:', error)
        return []
    }

    let userVotes: Set<string> = new Set()
    if (user) {
        const { data: votes } = await supabase
            .from('votes')
            .select('project_id')
            .eq('user_id', user.id)
        userVotes = new Set(votes?.map((v: any) => v.project_id) || [])
    }

    return (projects || []).map((p: any) => ({
        ...p,
        vote_count: p.votes?.[0]?.count || 0,
        comment_count: p.comments?.[0]?.count || 0,
        has_voted: userVotes.has(p.id)
    }))
}

export async function getUserProjects() {
    const supabase = (await createClient()) as any
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) return { projects: [], totalVotes: 0 }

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

    const mapped = (projects || []).map((p: any) => ({
        ...p,
        vote_count: p.votes?.[0]?.count || 0,
        has_voted: false
    }))

    const totalVotes = mapped.reduce((sum: number, p: any) => sum + (p.vote_count || 0), 0)

    return { projects: mapped, totalVotes }
}

export async function getWeeklyWinner() {
    const supabase = (await createClient()) as any
    const oneWeekAgo = new Date()
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7)

    const { data: projects, error } = await supabase
        .from('projects')
        .select(`
            *,
            votes:votes(count)
        `)
        .gte('created_at', oneWeekAgo.toISOString())

    if (error || !projects?.length) return null

    const mapped = projects.map((p: any) => ({
        ...p,
        vote_count: p.votes?.[0]?.count || 0,
        has_voted: false
    }))

    return mapped.sort((a: any, b: any) => b.vote_count - a.vote_count)[0] || null
}

export async function voteAction(projectId: string) {
    const supabase = (await createClient()) as any
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        return { error: 'Please sign in to vote' }
    }

    const { error } = await supabase
        .from('votes')
        .insert({
            project_id: projectId,
            user_id: user.id
        })

    if (error) {
        if (error.code === '23505') {
            return { error: 'You have already voted' }
        }
        return { error: 'Failed to vote' }
    }

    revalidatePath('/')
    revalidatePath('/leaderboard')
    return { success: true }
}

export async function submitProjectAction(formData: FormData) {
    const supabase = (await createClient()) as any
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect('/login')
    }

    const title = (formData.get('title') as string)?.trim()
    const description = (formData.get('description') as string)?.trim()
    const category = formData.get('category') as any
    const github_url = (formData.get('github_url') as string)?.trim()
    const demo_url = (formData.get('demo_url') as string)?.trim()
    const image_url = (formData.get('image_url') as string)?.trim()

    // Extract tools array from form data
    const tools = formData.getAll('tools').map(t => String(t).trim()).filter(Boolean)

    // Validation
    if (!title || title.length < 3) return { error: 'Title too short' }
    if (!description || description.length < 10) return { error: 'Description too short' }
    if (!github_url && !demo_url) return { error: 'At least one link required' }

    try {
        const { error } = await supabase.from('projects').insert({
            title,
            description,
            category,
            github_url: github_url || null,
            demo_url: demo_url || null,
            image_url: image_url || null,
            tools: tools.length > 0 ? tools : null,
            user_id: user.id,
        })

        if (error) {
            console.error('Submission error:', error)
            return { error: error.message }
        }

        revalidatePath('/')
        revalidatePath('/leaderboard')
        revalidatePath('/profile')
        return { success: true }
    } catch (error) {
        console.error('Unexpected submission error:', error)
        return { error: 'Failed to submit project' }
    }
}

export async function deleteProjectAction(projectId: string) {
    const supabase = (await createClient()) as any
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        return { error: 'You must be logged in to delete projects' }
    }

    try {
        // First verify ownership
        const { data: project } = await supabase
            .from('projects')
            .select('id')
            .eq('id', projectId)
            .eq('user_id', user.id)
            .single()

        if (!project) {
            return { error: 'Project not found or you do not have permission to delete it' }
        }

        // Delete associated votes first (foreign key constraint)
        await supabase
            .from('votes')
            .delete()
            .eq('project_id', projectId)

        // Now delete the project
        const { error } = await supabase
            .from('projects')
            .delete()
            .eq('id', projectId)
            .eq('user_id', user.id)

        if (error) {
            console.error('Delete error:', error)
            return { error: error.message }
        }

        revalidatePath('/')
        revalidatePath('/leaderboard')
        revalidatePath('/profile')
        return { success: true }
    } catch (error) {
        console.error('Unexpected delete error:', error)
        return { error: 'Failed to delete project' }
    }
}

export async function updateProjectAction(formData: FormData, projectId: string) {
    const supabase = (await createClient()) as any
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        return { error: 'You must be logged in to edit projects' }
    }

    const title = (formData.get('title') as string)?.trim()
    const description = (formData.get('description') as string)?.trim()
    const category = formData.get('category') as any
    const github_url = (formData.get('github_url') as string)?.trim()
    const demo_url = (formData.get('demo_url') as string)?.trim()
    const image_url = (formData.get('image_url') as string)?.trim()

    // Validation
    if (!title || title.length < 3) return { error: 'Title too short' }
    if (!description || description.length < 10) return { error: 'Description too short' }
    if (!github_url && !demo_url) return { error: 'Link required' }

    try {
        const { error } = await supabase
            .from('projects')
            .update({
                title,
                description,
                category,
                github_url: github_url || null,
                demo_url: demo_url || null,
                image_url: image_url || null,
            })
            .eq('id', projectId)
            .eq('user_id', user.id)

        if (error) {
            console.error('Update error:', error)
            return { error: error.message }
        }

        revalidatePath('/')
        revalidatePath('/leaderboard')
        revalidatePath('/profile')
        return { success: true }
    } catch (error) {
        console.error('Unexpected update error:', error)
        return { error: 'Failed to update project' }
    }
}

export async function sendFeedbackAction(formData: FormData) {
    const supabase = (await createClient()) as any
    const { data: { user } } = await supabase.auth.getUser()

    const name = formData.get('name') as string
    const email = formData.get('email') as string
    const feedback = formData.get('feedback') as string

    if (!feedback || feedback.length < 5) {
        return { error: 'Feedback too short' }
    }

    try {
        const { error } = await supabase.from('feedback').insert({
            name: name || null,
            email: email || null,
            feedback,
            user_id: user?.id || null,
        })

        if (error) {
            console.error('Feedback submission error:', error)
            return { error: error.message }
        }

        return { success: true }
    } catch (error) {
        console.error('Unexpected feedback error:', error)
        return { error: 'Failed to send feedback' }
    }
}

export async function signOutAction() {
    const supabase = (await createClient()) as any
    await supabase.auth.signOut()
    revalidatePath('/')
    redirect('/')
}

export async function getProjectById(projectId: string) {
    const supabase = (await createClient()) as any
    const { data: { user } } = await supabase.auth.getUser()

    const { data: project, error } = await supabase
        .from('projects')
        .select(`
            *,
            votes:votes(count),
            comments:comments(count)
        `)
        .eq('id', projectId)
        .single()

    if (error || !project) {
        return null
    }

    // Check if current user has voted
    let hasVoted = false
    if (user) {
        const { data: vote } = await supabase
            .from('votes')
            .select('id')
            .eq('project_id', projectId)
            .eq('user_id', user.id)
            .single()
        hasVoted = !!vote
    }

    // Get author info
    const { data: author } = await supabase
        .from('profiles')
        .select('id, email, full_name, avatar_url')
        .eq('id', project.user_id)
        .single()

    return {
        ...project,
        vote_count: project.votes?.[0]?.count || 0,
        comment_count: project.comments?.[0]?.count || 0,
        has_voted: hasVoted,
        author: author || { email: 'Anonymous' }
    }
}

export async function getProjectComments(projectId: string) {
    const supabase = (await createClient()) as any

    const { data: comments, error } = await supabase
        .from('comments')
        .select(`
            *,
            profiles:user_id(id, email, full_name, avatar_url)
        `)
        .eq('project_id', projectId)
        .order('created_at', { ascending: false })

    if (error) {
        console.error('Error fetching comments:', error)
        return []
    }

    return comments || []
}

export async function addCommentAction(projectId: string, content: string) {
    const supabase = (await createClient()) as any
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        return { error: 'Please sign in to comment' }
    }

    if (!content || content.trim().length < 2) {
        return { error: 'Comment too short' }
    }

    try {
        const { data, error } = await supabase
            .from('comments')
            .insert({
                content: content.trim(),
                project_id: projectId,
                user_id: user.id
            })
            .select()
            .single()

        if (error) {
            console.error('Comment error:', error)
            return { error: error.message }
        }

        revalidatePath(`/project/${projectId}`)
        return { success: true, comment: data }
    } catch (error) {
        console.error('Unexpected comment error:', error)
        return { error: 'Failed to post comment' }
    }
}

export async function deleteCommentAction(commentId: string) {
    const supabase = (await createClient()) as any
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        return { error: 'Please sign in' }
    }

    try {
        const { error } = await supabase
            .from('comments')
            .delete()
            .eq('id', commentId)
            .eq('user_id', user.id)

        if (error) {
            return { error: error.message }
        }

        revalidatePath('/')
        return { success: true }
    } catch (error) {
        return { error: 'Failed to delete comment' }
    }
}
