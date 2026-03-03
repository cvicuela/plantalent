import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import TalentProfile from '@/components/talent/TalentProfile'

export default async function AnuncioPage({ params }: { params: { id: string } }) {
  const supabase = createClient()
  const { data: listing } = await supabase
    .from('listings')
    .select('*, supplier:profiles(*)')
    .eq('id', params.id)
    .single()
  if (!listing) notFound()

  const { data: bookingIds } = await supabase.from('bookings').select('id').eq('listing_id', params.id)
  const ids = (bookingIds || []).map((b: { id: string }) => b.id)
  const { data: reviews } = ids.length > 0
    ? await supabase.from('reviews').select('*, reviewer:profiles!reviewer_id(*)').in('booking_id', ids).order('created_at', { ascending: false }).limit(20)
    : { data: [] }

  return <TalentProfile listing={listing} reviews={reviews || []} />
}
