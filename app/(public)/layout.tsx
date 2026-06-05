import React from 'react'
import Link from 'next/link'
import { BookOpen, User, Menu, Search } from 'lucide-react'

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 w-full border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-950/80 backdrop-blur">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
            <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-500" />
            <span>BlogFront</span>
          </Link>
          
          <nav className="hidden md:flex gap-6 items-center">
            <Link href="/" className="text-sm font-medium hover:text-blue-600 transition-colors">Home</Link>
            <Link href="/blog" className="text-sm font-medium hover:text-blue-600 transition-colors">All Posts</Link>
            <Link href="/about" className="text-sm font-medium hover:text-blue-600 transition-colors">About</Link>
          </nav>
          
          <div className="flex relative items-center gap-4">
            <button className="p-2 text-gray-500 hover:text-gray-900 dark:hover:text-gray-100 transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <Link href="/admin" className="p-2 text-gray-500 hover:text-gray-900 dark:hover:text-gray-100 transition-colors hidden md:flex items-center gap-2">
              <User className="w-5 h-5" />
              <span className="text-sm font-medium">Author Login</span>
            </Link>
            <button className="md:hidden p-2 text-gray-500 hover:text-gray-900 transition-colors">
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>
      
      <main className="flex-1">
        {children}
      </main>

      <footer className="border-t border-gray-200 dark:border-gray-800 py-12 bg-gray-50 dark:bg-gray-900 text-center text-sm text-gray-500">
        <div className="container mx-auto px-4">
          <p>© {new Date().getFullYear()} BlogFront. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
