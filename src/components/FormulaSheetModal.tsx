import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { X, MathOperations } from '@phosphor-icons/react'
import type { FormulaEntry, UnitData } from '../types/curriculum'
import { MathText } from './MathText'

interface FormulaSheetModalProps {
  open: boolean
  onClose: () => void
  formulas: FormulaEntry[]
  units: UnitData[]
}

const EASE_OUT = [0.32, 0.72, 0, 1] as const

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

  const filtered =
    selectedUnit === 'all' ? formulas : formulas.filter((f) => f.unitId === selectedUnit)

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0C0E]/30 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Reference Formula Sheet"
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.28, ease: EASE_OUT }}
            className="w-full max-w-3xl max-h-[85vh] rounded-[24px] bg-[#E6E9EF]/90 p-1.5 ring-1 ring-black/[0.08] shadow-[0_24px_60px_-16px_rgba(15,23,42,0.28)] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex-1 min-h-0 flex flex-col rounded-[18px] bg-[#FFFFFF] ring-1 ring-black/[0.08] overflow-hidden">
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#DFE3EB]">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-full bg-[#F5F7FA] border border-[#DFE3EB] flex items-center justify-center text-[#0B0C0E]">
                    <MathOperations size={16} weight="bold" />
                  </span>
                  <h2 className="text-base font-semibold text-[#0B0C0E]">Reference Formula Sheet</h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full p-2 text-[#454952] hover:text-[#0B0C0E] hover:bg-[#F5F7FA] transition-colors"
                  aria-label="Close formula sheet"
                >
                  <X size={16} weight="bold" />
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5 px-6 py-3 border-b border-[#DFE3EB] bg-[#F5F7FA]">
                <button
                  type="button"
                  onClick={() => setSelectedUnit('all')}
                  className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-all duration-200 ${
                    selectedUnit === 'all'
                      ? 'bg-[#0F1115] text-white shadow-sm'
                      : 'bg-[#FFFFFF] border border-[#DFE3EB] text-[#454952] hover:text-[#0B0C0E]'
                  }`}
                >
                  All Units
                </button>
                {units.map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => setSelectedUnit(u.id)}
                    className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-all duration-200 ${
                      selectedUnit === u.id
                        ? 'bg-[#0F1115] text-white shadow-sm'
                        : 'bg-[#FFFFFF] border border-[#DFE3EB] text-[#454952] hover:text-[#0B0C0E]'
                    }`}
                  >
                    Unit {u.number}
                  </button>
                ))}
              </div>

              <div className="overflow-y-auto p-6 space-y-3">
                {filtered.length === 0 ? (
                  <p className="text-sm text-[#454952] text-center py-8">
                    Formulas will appear here as units are loaded.
                  </p>
                ) : (
                  filtered.map((f) => (
                    <div
                      key={f.id}
                      className="rounded-xl border border-[#DFE3EB] bg-[#F5F7FA] shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                    >
                      <div>
                        <span className="inline-block rounded-full bg-[#EBF4FF] text-[#1D5D9B] px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-[0.05em] font-semibold">
                          {f.category}
                        </span>
                        <div className="text-sm font-semibold text-[#0B0C0E] mt-1.5">{f.name}</div>
                        <div className="text-xs text-[#454952] mt-0.5">
                          <MathText text={f.notes} />
                        </div>
                      </div>
                      <div className="rounded-xl border border-[#DFE3EB] bg-[#FFFFFF] px-4 py-2.5 shrink-0 shadow-[0_2px_6px_-2px_rgba(15,23,42,0.05)]">
                        <MathText text={f.equation} />
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
