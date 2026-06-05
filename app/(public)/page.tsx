'use client'

import React from 'react'
import { motion } from 'motion/react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="py-24 px-4 container mx-auto text-center max-w-4xl">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6"
        >
          Discover new perspectives.
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto"
        >
          Read the latest stories, ideas, and expertise from writers across the globe.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Link href="/blog" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 font-medium rounded-full hover:bg-gray-800 dark:hover:bg-white transition-colors">
            Start reading
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>

      {/* Empty State for Now */}
      <section className="py-16 px-4 container mx-auto mb-20">
        <div className="flex flex-col items-center justify-center py-20 text-center border border-dashed border-gray-300 dark:border-gray-700 rounded-2xl">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
            <span className="text-2xl">✍️</span>
          </div>
          <h2 className="text-2xl font-bold mb-2">Configure Supabase to view posts</h2>
          <p className="text-gray-500 max-w-md">
            This platform uses Supabase. Run the provided schema SQL in your Supabase SQL Editor and set up your Next.js environment variables.
          </p>
          <Link href="/admin" className="mt-6 text-blue-600 hover:underline">
            Go to Admin Dashboard
          </Link>
        </div>
      </section>
    </div>
  )
}
