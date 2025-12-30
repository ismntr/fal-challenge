'use client'

import { useState } from 'react'
import Link from 'next/link'
import { LogOut, User as UserIcon } from 'lucide-react'
import { signOutAction } from '@/app/actions'

interface UserMenuProps {
    user: {
        email?: string
        user_metadata?: {
            avatar_url?: string
        }
    }
}

export function UserMenu({ user }: UserMenuProps) {
    const [imgSrc, setImgSrc] = useState(user.user_metadata?.avatar_url || null)
    const [imgError, setImgError] = useState(false)

    return (
        <div className="relative group">
            <button className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center overflow-hidden hover:border-zinc-500 transition-all shadow-xl">
                {imgSrc && !imgError ? (
                    <img
                        key={imgSrc}
                        src={imgSrc}
                        alt="Profile"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                            console.log('Avatar load failed');
                            setImgError(true);
                        }}
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-zinc-900">
                        <UserIcon size={16} className="text-zinc-500" />
                    </div>
                )}
            </button>

            <div className="absolute right-0 top-full mt-2 w-48 bg-zinc-950 border border-zinc-800 rounded-lg shadow-2xl p-1.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <Link href="/profile" className="flex items-center gap-2 px-3 py-2 text-xs text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-md transition-colors mb-0.5">
                    <UserIcon size={14} />
                    Profile
                </Link>
                <div className="px-3 py-2 border-t border-zinc-900 mb-1">
                    <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">Signed in as</p>
                    <p className="text-xs text-white font-medium truncate">{user.email}</p>
                </div>
                <form action={signOutAction}>
                    <button className="w-full flex items-center gap-2 px-3 py-2 text-xs text-zinc-400 hover:text-red-400 hover:bg-red-400/5 rounded-md transition-colors">
                        <LogOut size={14} />
                        Sign Out
                    </button>
                </form>
            </div>
        </div>
    )
}
