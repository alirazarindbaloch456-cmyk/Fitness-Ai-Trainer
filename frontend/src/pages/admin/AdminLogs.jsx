import React, { useState, useEffect } from 'react'
import { ScrollText, Terminal, AlertTriangle } from 'lucide-react'
import { adminService } from '@/services/adminService'

export default function AdminLogs() {
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      try {
        const res = await adminService.getLogs()
        setLogs(res.system || [])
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
        <h1 className="font-display text-xl font-bold">System Operations & Error Logs</h1>
        <p className="text-xs text-slate-400">Real-time audit trail and server diagnostic events</p>
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 font-mono text-xs text-slate-300 space-y-2 overflow-x-auto">
        {logs.map((l, idx) => (
          <div key={idx} className="flex gap-4 border-b border-slate-900 pb-2">
            <span className="text-emerald-400">{l.timestamp || new Date().toISOString()}</span>
            <span className="uppercase text-amber-400 font-bold">[{l.severity || 'INFO'}]</span>
            <span>{l.event || l.message || 'System health check completed.'}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
