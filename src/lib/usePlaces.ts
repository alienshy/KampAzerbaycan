import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '../auth'
import { supabase } from './supabase'
import type { Place } from './types'

let placesCache: Place[] | null = null
let countsCache: Record<number, number> = {}

export function usePlaces() {
  const { user } = useAuth()
  const userId = user?.id
  const [places, setPlaces] = useState<Place[]>(placesCache ?? [])
  const [counts, setCounts] = useState<Record<number, number>>(countsCache)
  const [mine, setMine] = useState<number[]>([])
  const [loading, setLoading] = useState(!placesCache)
  const [error, setError] = useState('')

  const loadLikes = useCallback(async () => {
    const [all, own] = await Promise.all([
      supabase.rpc('kamp_like_counts'),
      userId ? supabase.from('kamp_likes').select('place_id') : Promise.resolve({ data: [] }),
    ])
    const rows = (all.data ?? []) as { place_id: number; likes: number }[]
    countsCache = Object.fromEntries(rows.map((row) => [row.place_id, Number(row.likes)]))
    setCounts(countsCache)
    setMine(((own.data ?? []) as { place_id: number }[]).map((row) => row.place_id))
  }, [userId])

  useEffect(() => {
    supabase
      .from('kamp_places')
      .select('*')
      .eq('status', 'approved')
      .order('id')
      .then(({ data, error }) => {
        if (error) {
          if (!placesCache) setError('Məlumatları yükləmək alınmadı. Bir az sonra yenidən cəhd edin.')
        } else {
          placesCache = data as Place[]
          setPlaces(placesCache)
        }
        setLoading(false)
      })
  }, [])

  useEffect(() => {
    loadLikes()
  }, [loadLikes])

  const toggleLike = async (placeId: number) => {
    if (!userId) return
    if (mine.includes(placeId)) {
      await supabase.from('kamp_likes').delete().eq('place_id', placeId).eq('user_id', userId)
    } else {
      await supabase.from('kamp_likes').insert({ place_id: placeId })
    }
    await loadLikes()
  }

  return { places, counts, mine, loading, error, toggleLike }
}
