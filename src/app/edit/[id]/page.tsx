import { createClient } from '@/utils/supabase/server'
import { redirect, notFound } from 'next/navigation'
import { EditForm } from '@/components/EditForm'

export default async function EditPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect('/login')
    }

    const { data: project, error } = await supabase
        .from('projects')
        .select('*')
        .eq('id', id)
        .eq('user_id', user.id)
        .single()

    if (error || !project) {
        notFound()
    }

    return (
        <div className="min-h-screen bg-black text-white">
            <EditForm project={project} />
        </div>
    )
}
