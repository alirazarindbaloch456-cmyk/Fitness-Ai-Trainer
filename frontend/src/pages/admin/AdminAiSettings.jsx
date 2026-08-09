import React, { useState } from 'react'
import { Cpu, Save } from 'lucide-react'
import { useToast } from '@/context/ToastContext'

export default function AdminAiSettings() {
  const [model, setModel] = useState('gemini-3.6-flash')
  const [temperature, setTemperature] = useState(0.7)
  const toast = useToast()

  const handleSave = (e) => {
    e.preventDefault()
    toast.success('AI Settings saved!')
  }

  return (
    <div className="space-y-6 pb-12 text-white max-w-3xl mx-auto">
      <div className="bg-[#151D2E] border border-slate-800 p-8 rounded-2xl space-y-6">
        <div className="flex items-center gap-3">
          <Cpu className="h-6 w-6 text-emerald-400" />
          <h1 className="font-display text-xl font-bold">AI Model & Provider Configuration</h1>
        </div>

        <form onSubmit={handleSave} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-300 font-bold mb-1">Primary LLM Model</label>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full rounded-xl bg-slate-900 border border-slate-700 p-2.5 text-white"
            >
              <option value="gemini-3.6-flash">Gemini 3.6 Flash (Fast & Recommended)</option>
              <option value="openai-gpt-4o">GPT-4o (Hybrid)</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-300 font-bold mb-1">Temperature ({temperature})</label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={temperature}
              onChange={(e) => setTemperature(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>

          <button
            type="submit"
            className="rounded-xl bg-emerald-500 hover:bg-emerald-600 px-6 py-2.5 font-bold text-white shadow-emerald-sm"
          >
            Save Configuration
          </button>
        </form>
      </div>
    </div>
  )
}
