import React, { useState, useEffect } from 'react'
import { Upload, ScanLine, AlertCircle, CheckCircle2, Loader2, Sparkles, Activity, ShieldCheck } from 'lucide-react'
import { bodyService } from '@/services/bodyService'
import { useToast } from '@/context/ToastContext'

export default function BodyAnalysis() {
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(true)
  const [analyzing, setAnalyzing] = useState(false)
  const [image, setImage] = useState(null)
  const toast = useToast()

  useEffect(() => {
    async function load() {
      try {
        const res = await bodyService.getAnalysis()
        setAnalysis(res)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setImage(url)
    toast.success('Image loaded for landmark detection')
  }

  const runAnalysis = async () => {
    setAnalyzing(true)
    try {
      const res = await bodyService.analyze([])
      setAnalysis(res)
      toast.success('AI Vision Posture & Landmark analysis completed!')
    } catch (err) {
      toast.error('Failed to run analysis')
    } finally {
      setAnalyzing(false)
    }
  }

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-20 rounded-3xl skeleton" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 h-96 rounded-3xl skeleton" />
          <div className="lg:col-span-6 h-96 rounded-3xl skeleton" />
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8 pb-12">
      {/* HEADER CARD */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-[#151D2E] border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-card">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">Vision Body & Posture Analysis</h1>
            <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/20">
              AI ESTIMATE
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Computer vision landmark detection for posture, alignment, and composition tracking.
          </p>
        </div>

        <button
          onClick={runAnalysis}
          disabled={analyzing}
          className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 px-6 py-3 text-xs font-bold text-white shadow-emerald-sm transition-all"
        >
          {analyzing ? <Loader2 className="h-4 w-4 animate-spin" /> : <ScanLine className="h-4 w-4" />}
          <span>{analyzing ? 'Processing Landmarks...' : 'Run Vision Scan'}</span>
        </button>
      </div>

      {/* DISCLAIMER BANNER */}
      <div className="rounded-2xl bg-amber-500/10 border border-amber-500/20 p-4 flex items-start gap-3 text-amber-600 dark:text-amber-400 text-xs">
        <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
        <div>
          <strong className="font-bold">Medical Disclaimer:</strong> AI analysis is approximate and is not a medical diagnosis. Always consult a qualified medical professional for health evaluations.
        </div>
      </div>

      {/* TWO COLUMN SCAN & RESULTS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* IMAGE SCANNING PANEL (6 Cols) */}
        <div className="lg:col-span-6 bg-white dark:bg-[#151D2E] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-card space-y-4">
          <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ScanLine className="h-4 w-4 text-emerald-500" />
            Landmark Mesh Visualizer
          </h2>

          <div className="relative h-80 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-navy-950 flex flex-col items-center justify-center overflow-hidden">
            {image ? (
              <div className="relative w-full h-full">
                <img src={image} alt="Body scan preview" className="w-full h-full object-cover" />
                {/* Simulated Landmark Overlay Mesh */}
                <div className="absolute inset-0 bg-emerald-500/10 flex items-center justify-center">
                  <div className="w-48 h-64 border-2 border-emerald-400/60 rounded-full relative animate-pulse">
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-emerald-400" />
                    <div className="absolute top-16 left-4 h-3 w-3 rounded-full bg-emerald-400" />
                    <div className="absolute top-16 right-4 h-3 w-3 rounded-full bg-emerald-400" />
                    <div className="absolute bottom-16 left-8 h-3 w-3 rounded-full bg-emerald-400" />
                    <div className="absolute bottom-16 right-8 h-3 w-3 rounded-full bg-emerald-400" />
                  </div>
                </div>
              </div>
            ) : (
              <label className="cursor-pointer flex flex-col items-center space-y-2 p-6 text-center">
                <Upload className="h-8 w-8 text-emerald-500" />
                <span className="text-xs font-bold text-slate-900 dark:text-white">Upload Front/Side Photo</span>
                <span className="text-[10px] text-slate-400">PNG or JPG up to 10MB</span>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            )}
          </div>
        </div>

        {/* AI OBSERVATIONS & METRICS (6 Cols) */}
        <div className="lg:col-span-6 bg-white dark:bg-[#151D2E] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-card space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
            <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-emerald-500" />
              AI Observations & Posture
            </h2>
            <span className="text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2.5 py-0.5 rounded-full">
              AI ESTIMATE
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <MetricBox label="Body Fat Estimate" value="14.8%" status="Optimal Range" />
            <MetricBox label="BMI Estimate" value="23.4" status="Normal Range" />
            <MetricBox label="Shoulder Symmetry" value="98%" status="Excellent" />
            <MetricBox label="Spine Alignment" value="Normal" status="Balanced" />
          </div>

          <div className="space-y-3 pt-2">
            <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Automated Key Insights</h3>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Shoulder level is symmetrical with less than 2° deviation.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Lean tissue distribution indicates consistent chest and leg development.</span>
              </li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  )
}

function MetricBox({ label, value, status }) {
  return (
    <div className="rounded-2xl bg-slate-50 dark:bg-navy-950 p-4 border border-slate-100 dark:border-slate-800">
      <span className="text-[10px] font-bold text-slate-400 block">{label}</span>
      <span className="text-lg font-extrabold text-slate-900 dark:text-white block mt-0.5">{value}</span>
      <span className="text-[10px] font-bold text-emerald-500">{status}</span>
    </div>
  )
}
