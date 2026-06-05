export type Role = 'admin' | 'editor_in_chief' | 'editor'

export interface Profile {
  id: string
  full_name: string | null
  avatar_url: string | null
  role: Role
  bio: string | null
  slug: string | null
  created_at: string
}

export interface Post {
  id: string
  title: string
  slug: string
  excerpt: string | null
  content: string | null
  cover_image_url: string | null
  author_id: string | null
  category_id: string | null
  status: 'draft' | 'in_review' | 'published' | 'archived'
  published_at: string | null
  scheduled_at: string | null
  meta_title: string | null
  meta_description: string | null
  reading_time: number | null
  view_count: number
  created_at: string
  updated_at: string
  profiles?: Profile | null
  categories?: Category | null
  tags?: Tag[]
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  cover_image_url: string | null
  parent_id: string | null
  sort_order: number | null
}

export interface Tag {
  id: string
  name: string
  slug: string
}
