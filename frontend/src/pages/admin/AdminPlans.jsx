import React, { useState, useEffect } from 'react'
import { FileText, Plus, Edit3, Trash2 } from 'lucide-react'
import { adminService } from '@/services/adminService'
import { useToast } from '@/context/ToastContext'

export default function AdminPlans() {
  const [plans, setPlans] = useState([])
  const [loading, setLoading] = useState(true)
  const toast = useToast()

  useEffect(() => {
    async function load() {
      try {
        const res = await adminService.getPlans()
        setPlans(res || [])
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  return (
    <div className="space-y-6 pb-12 text-white">
      <div className="flex justify-between items-center bg-[#151D2E] border border-slate-800 p-6 rounded-2xl">
        <div>
          <h1 className="font-display text-xl font-bold">Plan Templates Control</h1>
          <p className="text-xs text-slate-400">Configure master workout and nutrition templates</p>
        </div>
        <button
          onClick={() => toast.info('Create template modal opened')}
          className="rounded-xl bg-emerald-500 hover:bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-emerald-sm"
        >
          + New Template
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {plans.map((p, idx) => (
          <div key={idx} className="bg-[#151D2E] border border-slate-800 p-5 rounded-2xl space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="font-display text-sm font-bold text-white">{p.name || p.title || 'Master Training Plan'}</h3>
              <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                Active
              </span>
            </div>
            <p className="text-xs text-slate-400">{p.description || 'Base progressive overload training split.'}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
