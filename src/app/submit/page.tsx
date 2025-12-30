import { SubmitForm } from '@/components/SubmitForm'
import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'

export default async function SubmitPage() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect('/login')
    }

    return (
        <div className="min-h-screen bg-black text-white">
            <SubmitForm />
        </div>
    )
}
