import React, { useState, useEffect } from 'react'
import { MessageSquareWarning, ShieldAlert, CheckCircle2 } from 'lucide-react'
import { adminService } from '@/services/adminService'
import { useToast } from '@/context/ToastContext'

export default function AdminChat() {
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(true)
  const toast = useToast()

  useEffect(() => {
    async function load() {
      try {
        const res = await adminService.getChatLogs()
        setLogs(res || [])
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
      <div className="bg-[#151D2E] border border-slate-800 p-6 rounded-2xl">
        <h1 className="font-display text-xl font-bold">Chat Safety Moderation</h1>
        <p className="text-xs text-slate-400">Monitor flagged AI conversation threads and safety policy compliance</p>
      </div>

      <div className="bg-[#151D2E] border border-slate-800 rounded-2xl p-6 space-y-4">
        {logs.length === 0 ? (
          <p className="text-xs text-slate-400">No flagged conversation sessions.</p>
        ) : (
          logs.map((c, idx) => (
            <div key={idx} className="p-4 bg-slate-900 rounded-xl border border-slate-800 space-y-2 text-xs">
              <div className="flex justify-between items-center">
                <span className="font-bold text-white">{c.user || 'User Session'}</span>
                <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full">
                  {c.status || 'Flagged'}
                </span>
              </div>
              <p className="text-slate-300 font-mono text-[11px]">"{c.lastMessage || 'AI query log...'}"</p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
