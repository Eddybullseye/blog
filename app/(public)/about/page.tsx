import React from 'react'
import { motion } from 'motion/react'
import { BookOpen } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-4xl">
      <div className="text-center mb-16">
        <BookOpen className="w-16 h-16 mx-auto mb-6 text-blue-600 dark:text-blue-500" />
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">About BlogFront</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          A modern, full-stack publishing platform designed for writers, editors, and readers.
        </p>
      </div>

      <div className="prose prose-lg dark:prose-invert prose-blue mx-auto">
        <p>
          BlogFront is built with the latest web technologies including Next.js 14, standard Tailwind CSS, 
          and Supabase. It features a completely isolated Admin Dashboard for writers and editors with strict 
          Row-Level Security to ensure data integrity.
        </p>
        
        <h3>Features</h3>
        <ul>
          <li><strong>Role-based access:</strong> Admins, Editors-in-Chief, and general Editors.</li>
          <li><strong>Review Queue:</strong> A structured publishing workflow where editors submit drafts and admins review them before publishing.</li>
          <li><strong>Rich text editing:</strong> Writers use Tiptap block editor.</li>
          <li><strong>Fast & Responsive:</strong> Optimized static generation on the public frontend.</li>
        </ul>
        
        <p>
          If you are the developer or site owner, log into the Admin dashboard to manage your settings, read the analytics, configure roles, and start publishing content today. 
        </p>
      </div>
    </div>
  )
}
