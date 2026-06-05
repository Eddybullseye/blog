'use client'

import React, { useState } from 'react'
import { EditorContent, useEditor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Image from '@tiptap/extension-image'
import { createBrowserClient } from '@supabase/ssr'
import { Save, ArrowLeft, Image as ImageIcon } from 'lucide-react'
import Link from 'next/link'
import { useAuth } from '@/lib/auth'

export default function PostEditor() {
  const [title, setTitle] = useState('')
  const [saving, setSaving] = useState(false)
  const { user } = useAuth()

  const editor = useEditor({
    extensions: [StarterKit, Image],
    content: '<p>Start writing your post...</p>',
    editorProps: {
      attributes: {
        class: 'prose dark:prose-invert prose-blue max-w-none focus:outline-none min-h-[400px]',
      },
    },
  })

  // Simple stub for saving
  const handleSave = async (status: 'draft' | 'in_review') => {
    if (!editor || !user) return
    setSaving(true)
    
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co',
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder'
      )

      await supabase.from('posts').insert({
        title,
        slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
        content: editor.getHTML(),
        status,
        author_id: user.id
      })
      
      alert('Post saved successfully!')
    } catch (e: any) {
      alert(e.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/admin/posts" className="p-2 border border-gray-200 dark:border-gray-800 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <h1 className="text-xl font-bold">New Post</h1>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={() => handleSave('draft')}
            disabled={saving}
            className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors disabled:opacity-50"
          >
            Save Draft
          </button>
          <button 
            onClick={() => handleSave('in_review')}
            disabled={saving}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            Submit for Review
          </button>
        </div>
      </div>

      <div className="flex gap-6 flex-col lg:flex-row">
        <div className="flex-1 space-y-6">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden shadow-sm">
            <input
              type="text"
              placeholder="Post Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full text-3xl font-bold px-6 py-6 border-b border-gray-200 dark:border-gray-800 focus:outline-none bg-transparent"
            />
            
            <div className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-800 px-4 py-2 flex items-center gap-2">
               <button 
                 onClick={() => editor?.chain().focus().toggleBold().run()}
                 className={`p-1.5 rounded text-sm font-bold ${editor?.isActive('bold') ? 'bg-gray-200 dark:bg-gray-700' : 'hover:bg-gray-200 dark:hover:bg-gray-700'}`}
               >
                 B
               </button>
               <button 
                 onClick={() => editor?.chain().focus().toggleItalic().run()}
                 className={`p-1.5 rounded text-sm italic font-serif ${editor?.isActive('italic') ? 'bg-gray-200 dark:bg-gray-700' : 'hover:bg-gray-200 dark:hover:bg-gray-700'}`}
               >
                 I
               </button>
               <button 
                 className="p-1.5 rounded text-sm hover:bg-gray-200 dark:hover:bg-gray-700"
               >
                 <ImageIcon className="w-4 h-4" />
               </button>
            </div>
            
            <div className="p-6">
              <EditorContent editor={editor} />
            </div>
          </div>
        </div>

        <div className="w-full lg:w-80 space-y-6">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 shadow-sm">
            <h3 className="font-semibold mb-4">Publishing</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Status</label>
                <div className="text-sm px-3 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-gray-500">Draft</div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Author</label>
                <div className="text-sm px-3 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-gray-500">{user?.email}</div>
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 shadow-sm">
             <h3 className="font-semibold mb-4">Metadata</h3>
             <div className="space-y-4">
               <div>
                  <label className="block text-sm font-medium mb-1">Category</label>
                  <select className="w-full text-sm border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 bg-white dark:bg-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500">
                    <option value="">Select category...</option>
                  </select>
               </div>
               <div>
                  <label className="block text-sm font-medium mb-1">Excerpt</label>
                  <textarea className="w-full text-sm border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 bg-white dark:bg-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500" rows={3}></textarea>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  )
}
