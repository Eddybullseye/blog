'use client'

import React, { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { FileText, Eye, CheckCircle, Clock } from 'lucide-react'
import { createBrowserClient } from '@supabase/ssr'

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalPosts: 0,
    published: 0,
    drafts: 0,
    totalViews: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchStats() {
      try {
        const supabase = createBrowserClient(
          process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co',
          process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder'
        )
        
        // Mock query logic because the exact counts need proper admin query
        // but this shows the intent for the final implementation.
        const { count: totalPosts } = await supabase.from('posts').select('*', { count: 'exact', head: true })
        const { count: published } = await supabase.from('posts').select('*', { count: 'exact', head: true }).eq('status', 'published')
        const { count: drafts } = await supabase.from('posts').select('*', { count: 'exact', head: true }).eq('status', 'draft')
        
        setStats({
          totalPosts: totalPosts || 0,
          published: published || 0,
          drafts: drafts || 0,
          totalViews: 0 // Mock view count
        })
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    }
    
    fetchStats()
  }, [])

  const statCards = [
    { name: 'Total Posts', value: stats.totalPosts, icon: FileText, color: 'bg-blue-500' },
    { name: 'Published', value: stats.published, icon: CheckCircle, color: 'bg-green-500' },
    { name: 'Drafts', value: stats.drafts, icon: Clock, color: 'bg-orange-500' },
    { name: 'Total Views', value: stats.totalViews, icon: Eye, color: 'bg-purple-500' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Dashboard Overview</h1>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
             <div key={i} className="h-32 bg-gray-100 dark:bg-gray-800 rounded-xl animate-pulse"></div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((stat, i) => (
            <motion.div
              key={stat.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.name}</p>
                  <p className="text-3xl font-bold mt-2">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        <div className="lg:col-span-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 shadow-sm">
          <h2 className="text-lg font-bold mb-4">Recent Activity</h2>
          <div className="py-12 flex flex-col items-center justify-center text-gray-500">
            <Clock className="w-8 h-8 mb-2 opacity-50" />
            <p>No recent activity</p>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 shadow-sm">
          <h2 className="text-lg font-bold mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <button className="w-full text-left px-4 py-3 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors text-sm font-medium">
              Create New Post
            </button>
            <button className="w-full text-left px-4 py-3 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors text-sm font-medium">
              Manage Categories
            </button>
            <button className="w-full text-left px-4 py-3 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors text-sm font-medium">
              Review Queue
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
