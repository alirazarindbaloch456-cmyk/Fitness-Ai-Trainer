import React from 'react'
import { Settings, Save } from 'lucide-react'
import { useToast } from '@/context/ToastContext'

export default function AdminSystemSettings() {
  const toast = useToast()

  const handleSave = (e) => {
    e.preventDefault()
    toast.success('System Settings updated!')
  }

  return (
    <div className="space-y-6 pb-12 text-white max-w-3xl mx-auto">
      <div className="bg-[#151D2E] border border-slate-800 p-8 rounded-2xl space-y-6">
        <div className="flex items-center gap-3">
          <Settings className="h-6 w-6 text-emerald-400" />
          <h1 className="font-display text-xl font-bold">System Operations & Security Settings</h1>
        </div>

        <form onSubmit={handleSave} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-300 font-bold mb-1">Max Concurrent AI Requests</label>
            <input
              type="number"
              defaultValue={50}
              className="w-full rounded-xl bg-slate-900 border border-slate-700 p-2.5 text-white"
            />
          </div>

          <button
            type="submit"
            className="rounded-xl bg-emerald-500 hover:bg-emerald-600 px-6 py-2.5 font-bold text-white shadow-emerald-sm"
          >
            Save System Settings
          </button>
        </form>
      </div>
    </div>
  )
}
