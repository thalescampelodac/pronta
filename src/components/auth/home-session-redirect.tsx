'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export function HomeSessionRedirect() {
  const router = useRouter()

  useEffect(() => {
    const supabase = createClient()

    if (!supabase) {
      return
    }

    supabase.auth.getSession().then(({ data }) => {
      if (data.session?.user) {
        router.replace('/app')
      }
    })
  }, [router])

  return null
}
