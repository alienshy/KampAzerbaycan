export type Place = {
  id: number
  name: string
  location: string
  info: string
  map_url: string
  image_url: string
  image_credit: string
  image_source: string
  status: 'pending' | 'approved'
  created_by: string | null
  created_at: string
}

export type Comment = {
  id: number
  place_id: number
  author_name: string
  body: string
  created_at: string
}
