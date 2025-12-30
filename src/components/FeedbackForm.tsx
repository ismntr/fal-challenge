'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquare, X, Send, Loader2 } from 'lucide-react'
import { sendFeedbackAction } from '@/app/actions'
import { toast } from 'sonner'

export function FeedbackForm() {
    const [isOpen, setIsOpen] = useState(false)
    const [isPending, setIsPending] = useState(false)

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setIsPending(true)

        const formData = new FormData(e.currentTarget)
        const result = await sendFeedbackAction(formData)

        setIsPending(false)
        if (result.success) {
            toast.success('Thank you for your feedback!')
            setIsOpen(false)
        } else {
            toast.error(result.error || 'Failed to send feedback')
        }
    }

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="text-zinc-500 hover:text-white transition-colors flex items-center gap-2 group"
            >
                <MessageSquare size={14} className="group-hover:scale-110 transition-transform" />
                Send Feedback
            </button>

            <AnimatePresence>
                {isOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                        />

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative w-full max-w-md bg-zinc-950 border border-zinc-900 rounded-3xl p-8 shadow-2xl"
                        >
                            <button
                                onClick={() => setIsOpen(false)}
                                className="absolute top-4 right-4 p-2 text-zinc-500 hover:text-white rounded-full hover:bg-zinc-900 transition-all"
                            >
                                <X size={20} />
                            </button>

                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-3 bg-white/5 rounded-2xl">
                                    <MessageSquare size={24} className="text-white" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-white tracking-tight">Feedback</h2>
                                    <p className="text-xs text-zinc-500 font-medium">Help us improve FALanca</p>
                                </div>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-1">Your Name (Optional)</label>
                                    <input
                                        name="name"
                                        placeholder="Jane Doe"
                                        className="w-full bg-zinc-900/50 border border-zinc-900 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-700 focus:border-white/20 transition-all outline-none"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking_widest text-zinc-500 ml-1">Your Email (Optional)</label>
                                    <input
                                        name="email"
                                        type="email"
                                        placeholder="jane@example.com"
                                        className="w-full bg-zinc-900/50 border border-zinc-900 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-700 focus:border-white/20 transition-all outline-none"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-1">Message</label>
                                    <textarea
                                        name="feedback"
                                        required
                                        rows={4}
                                        placeholder="How can we make this platform better?"
                                        className="w-full bg-zinc-900/50 border border-zinc-900 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-700 focus:border-white/20 transition-all outline-none resize-none"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={isPending}
                                    className="w-full bg-white text-black font-black py-4 rounded-xl hover:bg-zinc-200 transition-all uppercase tracking-widest text-xs flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isPending ? (
                                        <Loader2 size={16} className="animate-spin" />
                                    ) : (
                                        <>
                                            Submit Feedback
                                            <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                        </>
                                    )}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    )
}
