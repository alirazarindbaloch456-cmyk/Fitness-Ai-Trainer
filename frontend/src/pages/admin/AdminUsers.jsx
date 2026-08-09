import React, { useState, useEffect } from 'react'
import { Users, Search, Filter, ShieldAlert, CheckCircle2, MoreVertical } from 'lucide-react'
import { adminService } from '@/services/adminService'
import { useToast } from '@/context/ToastContext'

export default function AdminUsers() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const toast = useToast()

  useEffect(() => {
    async function load() {
      setLoading(true)
      try {
        const res = await adminService.getUsers({ search })
        setUsers(res.items || [])
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [search])

  const toggleStatus = async (id, currentStatus) => {
    const nextStatus = currentStatus === 'active' ? 'suspended' : 'active'
    try {
      await adminService.updateUserStatus(id, nextStatus)
      setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, status: nextStatus } : u)))
      toast.success(`User status changed to ${nextStatus}`)
    } catch (err) {
      toast.error('Failed to update status')
    }
  }

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#151D2E] border border-slate-800 p-6 rounded-2xl text-white">
        <div>
          <h1 className="font-display text-xl font-bold">User Management Operations</h1>
          <p className="text-xs text-slate-400">View, audit, and modify registered member permissions</p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search users..."
            className="w-full rounded-xl border border-slate-700 bg-slate-900 pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
          />
        </div>
      </div>

      {/* DESKTOP TABLE & MOBILE CARDS */}
      <div className="bg-[#151D2E] border border-slate-800 rounded-2xl overflow-hidden shadow-card text-white">
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/60 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="p-4">User</th>
                <th className="p-4">Role</th>
                <th className="p-4">Status</th>
                <th className="p-4">Fitness Score</th>
                <th className="p-4">Joined Date</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-xs">
              {loading ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400">Loading user database...</td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400">No users found.</td>
                </tr>
              ) : (
                users.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-800/50 transition-colors">
                    <td className="p-4 font-bold flex items-center gap-2">
                      <div className="h-7 w-7 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs">
                        {u.name?.charAt(0)}
                      </div>
                      <div>
                        <span className="block text-white">{u.name}</span>
                        <span className="block text-[10px] text-slate-400">{u.email}</span>
                      </div>
                    </td>
                    <td className="p-4 uppercase font-semibold text-[10px] text-slate-300">{u.role}</td>
                    <td className="p-4">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          u.status === 'active'
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'bg-red-500/10 text-red-400 border border-red-500/20'
                        }`}
                      >
                        {u.status}
                      </span>
                    </td>
                    <td className="p-4 font-bold">{u.fitnessScore || 85} / 100</td>
                    <td className="p-4 text-slate-400">{u.createdAt ? new Date(u.createdAt).toLocaleDateString() : 'Recent'}</td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => toggleStatus(u.id, u.status)}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                          u.status === 'active' ? 'bg-red-500/10 hover:bg-red-500/20 text-red-400' : 'bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400'
                        }`}
                      >
                        {u.status === 'active' ? 'Suspend' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* MOBILE CARD CONVERSION */}
        <div className="md:hidden divide-y divide-slate-800 p-4 space-y-4">
          {users.map((u) => (
            <div key={u.id} className="pt-4 space-y-2 text-xs">
              <div className="flex justify-between items-center">
                <span className="font-bold text-white">{u.name}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    u.status === 'active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                  }`}
                >
                  {u.status}
                </span>
              </div>
              <p className="text-slate-400 text-[11px]">{u.email}</p>
              <div className="flex justify-between items-center pt-2">
                <span className="text-slate-400">Score: {u.fitnessScore || 85}</span>
                <button
                  onClick={() => toggleStatus(u.id, u.status)}
                  className="rounded-lg bg-slate-800 px-3 py-1 text-xs font-bold text-white"
                >
                  Toggle Status
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
