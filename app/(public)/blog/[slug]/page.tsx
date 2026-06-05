'use client'

import React, { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { createBrowserClient } from '@supabase/ssr'
import { Post } from '@/types'
import { formatDate, estimateReadingTime } from '@/lib/utils'
import { ArrowLeft, Calendar, User, Clock } from 'lucide-react'

export default function SinglePost() {
  const { slug } = useParams()
  const [post, setPost] = useState<Post | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchPost() {
      if (!slug) return
      try {
        const supabase = createBrowserClient(
          process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co',
          process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder'
        )
        const { data, error } = await supabase
          .from('posts')
          .select('*, profiles(full_name), categories(name)')
          .eq('slug', slug)
          .single()
          
        if (data) {
          setPost(data as any)
          
          // Increment view count
          if (data.status === 'published') {
            try {
              await supabase.rpc('increment_view_count', { post_id: data.id })
            } catch (e) {}
          }
        }
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchPost()
  }, [slug])

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16 max-w-3xl animate-pulse">
        <div className="h-4 w-24 bg-gray-200 dark:bg-gray-800 rounded mb-8"></div>
        <div className="h-12 w-3/4 bg-gray-200 dark:bg-gray-800 rounded mb-6"></div>
        <div className="flex gap-4 mb-12">
          <div className="h-4 w-32 bg-gray-200 dark:bg-gray-800 rounded"></div>
          <div className="h-4 w-32 bg-gray-200 dark:bg-gray-800 rounded"></div>
        </div>
        <div className="space-y-4">
          <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-full"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-full"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-5/6"></div>
        </div>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="container mx-auto px-4 py-32 text-center max-w-md">
        <h1 className="text-3xl font-bold mb-4">Post not found</h1>
        <p className="text-gray-500 mb-8">The post you are looking for does not exist or has been removed.</p>
        <Link href="/blog" className="inline-flex items-center gap-2 text-blue-600 font-medium hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back to blog
        </Link>
      </div>
    )
  }

  return (
    <div className="bg-white dark:bg-gray-950">
      <article className="container mx-auto px-4 py-16 max-w-3xl">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 dark:hover:text-gray-100 mb-10 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to blog
        </Link>
        
        <div className="mb-8">
          <div className="text-sm font-bold text-blue-600 dark:text-blue-500 uppercase tracking-wider mb-4">
            {post.categories?.name || 'Uncategorized'}
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.15] mb-6">
            {post.title}
          </h1>
          
          {post.excerpt && (
            <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
              {post.excerpt}
            </p>
          )}
          
          <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-sm text-gray-500 border-y border-gray-100 dark:border-gray-900 py-4">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span className="font-medium text-gray-900 dark:text-gray-100">{post.profiles?.full_name || 'Anonymous'}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <time>{formatDate(post.created_at)}</time>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{post.reading_time || estimateReadingTime(post.content || '')} min read</span>
            </div>
          </div>
        </div>

        {post.cover_image_url && (
          <figure className="mb-12 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={post.cover_image_url} alt={post.title} className="w-full h-auto object-cover" />
          </figure>
        )}

        <div 
          className="prose prose-lg dark:prose-invert prose-blue max-w-none prose-headings:font-bold prose-a:font-medium custom-content"
          dangerouslySetInnerHTML={{ __html: post.content || '' }}
        />
        
        {post.tags && post.tags.length > 0 && (
          <div className="mt-12 pt-8 border-t border-gray-100 dark:border-gray-900 flex flex-wrap gap-2">
            {post.tags.map(tag => (
              <span key={tag.id} className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-sm font-medium rounded-full text-gray-700 dark:text-gray-300">
                #{tag.name}
              </span>
            ))}
          </div>
        )}
      </article>
      <style dangerouslySetInnerHTML={{__html: `
        .custom-content img { border-radius: 0.75rem; border: 1px solid rgba(156, 163, 175, 0.2); }
      `}} />
    </div>
  )
}
