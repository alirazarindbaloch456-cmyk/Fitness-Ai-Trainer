import React, { useState, useEffect } from 'react'
import { Bot, Check, AlertTriangle, Search } from 'lucide-react'
import { adminService } from '@/services/adminService'
import { useToast } from '@/context/ToastContext'

export default function AdminAiOutputs() {
  const [outputs, setOutputs] = useState([])
  const [loading, setLoading] = useState(true)
  const toast = useToast()

  useEffect(() => {
    async function load() {
      try {
        const res = await adminService.getAiOutputs()
        setOutputs(res || [])
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const handleReview = async (id, action) => {
    try {
      await adminService.reviewOutput(id, action)
      setOutputs((prev) =>
        prev.map((o) => (o.id === id ? { ...o, status: action === 'approve' ? 'approved' : 'flagged' } : o))
      )
      toast.success(`Output ${action === 'approve' ? 'approved' : 'flagged'}`)
    } catch (err) {
      toast.error('Failed to update status')
    }
  }

  return (
    <div className="space-y-6 pb-12 text-white">
      <div className="bg-[#151D2E] border border-slate-800 p-6 rounded-2xl">
        <h1 className="font-display text-xl font-bold">AI Generation Audit</h1>
        <p className="text-xs text-slate-400">Review generated workout & diet plans for safety compliance</p>
      </div>

      <div className="bg-[#151D2E] border border-slate-800 rounded-2xl overflow-hidden shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/60 text-[11px] font-bold text-slate-400 uppercase">
                <th className="p-4">ID</th>
                <th className="p-4">Type</th>
                <th className="p-4">User</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {loading ? (
                <tr><td colSpan={5} className="p-6 text-center text-slate-400">Loading AI logs...</td></tr>
              ) : outputs.length === 0 ? (
                <tr><td colSpan={5} className="p-6 text-center text-slate-400">No output records.</td></tr>
              ) : (
                outputs.map((o) => (
                  <tr key={o.id} className="hover:bg-slate-800/40">
                    <td className="p-4 font-mono text-[11px] text-slate-400">{o.id}</td>
                    <td className="p-4 uppercase font-bold text-emerald-400">{o.type || 'Workout'}</td>
                    <td className="p-4 font-bold">{o.user || 'Alex Morgan'}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        o.status === 'approved' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                      }`}>
                        {o.status || 'pending'}
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => handleReview(o.id, 'approve')}
                        className="rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 px-2.5 py-1 text-[11px] font-bold text-emerald-400"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleReview(o.id, 'flag')}
                        className="rounded-lg bg-red-500/10 hover:bg-red-500/20 px-2.5 py-1 text-[11px] font-bold text-red-400"
                      >
                        Flag
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
