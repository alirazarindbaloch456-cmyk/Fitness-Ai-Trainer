import React, { useState, useEffect } from 'react'
import { ImageIcon, Check, Trash2, AlertTriangle } from 'lucide-react'
import { adminService } from '@/services/adminService'
import { useToast } from '@/context/ToastContext'

export default function AdminImages() {
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)
  const toast = useToast()

  useEffect(() => {
    async function load() {
      try {
        const res = await adminService.getModerationImages()
        setImages(res.items || [])
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const handleModerate = async (id, action) => {
    try {
      await adminService.moderateImage(id, action)
      setImages((prev) => prev.filter((i) => i.id !== id))
      toast.success(`Image ${action} completed`)
    } catch (err) {
      toast.error('Action failed')
    }
  }

  return (
    <div className="space-y-6 pb-12 text-white">
      <div className="bg-[#151D2E] border border-slate-800 p-6 rounded-2xl">
        <h1 className="font-display text-xl font-bold">Image Moderation Queue</h1>
        <p className="text-xs text-slate-400">Review user uploaded body progress photos for community guidelines</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {loading ? (
          <div className="col-span-3 text-center p-8 text-slate-400">Loading image queue...</div>
        ) : images.length === 0 ? (
          <div className="col-span-3 text-center p-8 text-slate-400">No pending images for review. All clear!</div>
        ) : (
          images.map((img) => (
            <div key={img.id} className="bg-[#151D2E] border border-slate-800 rounded-2xl overflow-hidden shadow-card p-4 space-y-3">
              <div className="h-40 rounded-xl bg-slate-900 flex items-center justify-center text-slate-500 font-mono text-xs">
                {img.name || 'Body Scan Image'}
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-300">{img.user || 'User Upload'}</span>
                <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full">
                  Pending
                </span>
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => handleModerate(img.id, 'approve')}
                  className="flex-1 rounded-xl bg-emerald-500 hover:bg-emerald-600 py-1.5 text-xs font-bold text-white shadow-emerald-sm transition-all"
                >
                  Approve
                </button>
                <button
                  onClick={() => handleModerate(img.id, 'delete')}
                  className="rounded-xl bg-red-500/10 hover:bg-red-500/20 px-3 py-1.5 text-xs font-bold text-red-400"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
