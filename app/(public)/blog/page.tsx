'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion } from 'motion/react'
import { createBrowserClient } from '@supabase/ssr'
import { Post } from '@/types'
import { formatDate } from '@/lib/utils'
import { Calendar, User } from 'lucide-react'

export default function BlogList() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchPublishedPosts() {
      try {
        const supabase = createBrowserClient(
          process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co',
          process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder'
        )
        const { data, error } = await supabase
          .from('posts')
          .select('*, profiles(full_name), categories(name)')
          .eq('status', 'published')
          .order('created_at', { ascending: false })
          
        if (data) {
          setPosts(data as any)
        }
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchPublishedPosts()
  }, [])

  return (
    <div className="container mx-auto px-4 py-16 max-w-5xl">
       <div className="mb-12 text-center md:text-left">
         <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">Latest Posts</h1>
         <p className="text-xl text-gray-600 dark:text-gray-400">Thoughts, stories and ideas.</p>
       </div>

       {loading ? (
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           {[...Array(4)].map((_, i) => (
             <div key={i} className="animate-pulse">
               <div className="bg-gray-200 dark:bg-gray-800 rounded-2xl h-64 mb-4"></div>
               <div className="h-6 bg-gray-200 dark:bg-gray-800 rounded w-3/4 mb-2"></div>
               <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-1/2"></div>
             </div>
           ))}
         </div>
       ) : posts.length === 0 ? (
         <div className="py-20 text-center border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-2xl">
           <h3 className="text-2xl font-bold mb-2">No posts found</h3>
           <p className="text-gray-500">Check back later for new content.</p>
         </div>
       ) : (
         <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
           {posts.map((post, i) => (
             <motion.article 
               key={post.id}
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: i * 0.1 }}
               className="group flex flex-col"
             >
               <Link href={`/blog/${post.slug}`} className="block overflow-hidden rounded-2xl mb-6 aspect-video bg-gray-100 dark:bg-gray-900 border border-gray-100 dark:border-gray-800">
                 {post.cover_image_url ? (
                   // eslint-disable-next-line @next/next/no-img-element
                   <img src={post.cover_image_url} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                 ) : (
                   <div className="w-full h-full flex items-center justify-center text-4xl bg-gray-100 dark:bg-gray-800 text-gray-300 dark:text-gray-700">
                     <span className="opacity-50">Image Placeholder</span>
                   </div>
                 )}
               </Link>
               
               <div className="flex items-center gap-3 text-xs font-medium text-blue-600 dark:text-blue-400 mb-3 uppercase tracking-wider">
                 <span>{post.categories?.name || 'Uncategorized'}</span>
               </div>
               
               <Link href={`/blog/${post.slug}`} className="block group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                 <h2 className="text-2xl font-bold leading-tight mb-3">{post.title}</h2>
               </Link>
               
               <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3 flex-1 text-sm md:text-base leading-relaxed">
                 {post.excerpt || post.content?.replace(/<[^>]+>/g, '').substring(0, 150) + '...'}
               </p>
               
               <div className="flex items-center gap-4 text-xs text-gray-500 mt-auto pt-4 border-t border-gray-100 dark:border-gray-800/50">
                 <div className="flex items-center gap-1.5">
                   <User className="w-3.5 h-3.5" />
                   <span>{post.profiles?.full_name || 'Anonymous'}</span>
                 </div>
                 <div className="flex items-center gap-1.5">
                   <Calendar className="w-3.5 h-3.5" />
                   <time>{formatDate(post.created_at)}</time>
                 </div>
               </div>
             </motion.article>
           ))}
         </div>
       )}
    </div>
  )
}
