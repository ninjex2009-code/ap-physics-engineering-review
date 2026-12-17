import { useEffect, useState } from 'react'
import { X, MathOperations } from '@phosphor-icons/react'
import type { FormulaEntry, UnitData } from '../types/curriculum'
import { MathText } from './MathText'

interface FormulaSheetModalProps {
  open: boolean
  onClose: () => void
  formulas: FormulaEntry[]
  units: UnitData[]
}

export function FormulaSheetModal({ open, onClose, formulas, units }: FormulaSheetModalProps) {
  const [selectedUnit, setSelectedUnit] = useState<string>('all')

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const filtered =
    selectedUnit === 'all' ? formulas : formulas.filter((f) => f.unitId === selectedUnit)

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Reference Formula Sheet"
        className="w-full max-w-3xl max-h-[85vh] flex flex-col rounded-xl border border-[#EAEAEA] bg-[#FFFFFF]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#EAEAEA]">
          <div className="flex items-center gap-2.5">
            <MathOperations size={18} weight="bold" className="text-[#111111]" />
            <h2 className="text-base font-semibold text-[#111111]">Reference Formula Sheet</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-[#6E6D6A] hover:text-[#111111] hover:bg-[#F7F6F3] transition"
            aria-label="Close formula sheet"
          >
            <X size={16} weight="bold" />
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5 px-6 py-3 border-b border-[#EAEAEA] bg-[#FBFBFA]">
          <button
            type="button"
            onClick={() => setSelectedUnit('all')}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              selectedUnit === 'all'
                ? 'bg-[#111111] text-[#FFFFFF]'
                : 'bg-[#FFFFFF] border border-[#EAEAEA] text-[#6E6D6A] hover:text-[#111111]'
            }`}
          >
            All Units
          </button>
          {units.map((u) => (
            <button
              key={u.id}
              type="button"
              onClick={() => setSelectedUnit(u.id)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                selectedUnit === u.id
                  ? 'bg-[#111111] text-[#FFFFFF]'
                  : 'bg-[#FFFFFF] border border-[#EAEAEA] text-[#6E6D6A] hover:text-[#111111]'
              }`}
            >
              Unit {u.number}
            </button>
          ))}
        </div>

        <div className="overflow-y-auto p-6 space-y-3">
          {filtered.length === 0 ? (
            <p className="text-sm text-[#6E6D6A] text-center py-8">
              Formulas will appear here as units are loaded.
            </p>
          ) : (
            filtered.map((f) => (
              <div
                key={f.id}
                className="rounded-xl border border-[#EAEAEA] bg-[#FBFBFA] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#EBF4FF] text-[#1D5D9B] px-2 py-0.5 text-[10px] font-mono uppercase tracking-[0.05em]">
                    {f.category}
                  </span>
                  <div className="text-sm font-semibold text-[#111111] mt-1">{f.name}</div>
                  <div className="text-xs text-[#6E6D6A] mt-0.5">
                    <MathText text={f.notes} />
                  </div>
                </div>
                <div className="rounded-lg border border-[#EAEAEA] bg-[#FFFFFF] px-4 py-2 shrink-0">
                  <MathText text={f.equation} />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
