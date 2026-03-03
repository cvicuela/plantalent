'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { Category, Listing } from '@/types'

export function useListings(category: Category, subcategory?: string, search?: string) {
  const [listings, setListings] = useState<Listing[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const supabase = createClient()
    let query = supabase
      .from('listings')
      .select('*, supplier:profiles(*)')
      .eq('category', category)
      .eq('is_active', true)
      .order('rating', { ascending: false })

    if (subcategory) query = query.eq('subcategory', subcategory)
    if (search) query = query.ilike('title', `%${search}%`)

    query.then(({ data }) => {
      setListings(data || [])
      setLoading(false)
    })
  }, [category, subcategory, search])

  return { listings, loading }
}
