import { createClient } from '@/utils/supabase/server'
import { NextResponse } from 'next/server'

export async function GET() {
    const supabase = await createClient() as any

    // Try to insert into feedback table to check if it exists
    const { error: testError } = await supabase.from('feedback').select('id').limit(1)

    if (testError && testError.message.includes('does not exist')) {
        return NextResponse.json({
            error: 'Feedback table does not exist. Please create it manually.',
            sql: `
CREATE TABLE public.feedback (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT,
    email TEXT,
    feedback TEXT NOT NULL,
    user_id UUID REFERENCES auth.users(id),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.feedback ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert feedback" ON public.feedback FOR INSERT WITH CHECK (true);
            `
        }, { status: 500 })
    }

    return NextResponse.json({ success: true, message: 'Feedback table exists!' })
}
