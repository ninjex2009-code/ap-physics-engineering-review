import type { ReactNode } from 'react'
import { ArrowCounterClockwise } from '@phosphor-icons/react'

interface LabFrameProps {
  title: string
  caption?: string
  onReset: () => void
  children: ReactNode
}

export function LabFrame({ title, caption, onReset, children }: LabFrameProps) {
  return (
    <div className="rounded-2xl border border-[#DFE3EB] bg-[#F5F7FA] shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)] p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-[0.06em] text-[#454952]">
            Interactive Lab
          </div>
          <h4 className="text-sm font-semibold text-[#0B0C0E] mt-0.5">{title}</h4>
          {caption && <p className="text-xs text-[#454952] mt-0.5">{caption}</p>}
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#DFE3EB] bg-[#FFFFFF] px-3 py-1 text-xs font-semibold text-[#454952] hover:text-[#0B0C0E] hover:border-[#B8C0CC] active:scale-[0.98] transition-all"
          title="Reset parameters"
        >
          <ArrowCounterClockwise size={13} weight="bold" />
          Reset
        </button>
      </div>
      {children}
    </div>
  )
}

interface SliderControlProps {
  label: string
  value: number
  min: number
  max: number
  step: number
  unit?: string
  onChange: (val: number) => void
}

export function SliderControl({
  label,
  value,
  min,
  max,
  step,
  unit = '',
  onChange,
}: SliderControlProps) {
  const decimals = step < 0.1 ? 2 : step < 1 ? 1 : 0
  return (
    <label className="flex flex-col gap-1">
      <div className="flex items-center justify-between text-xs">
        <span className="text-[#454952] font-medium">{label}</span>
        <span className="font-mono tabular-nums text-[#0B0C0E] font-semibold">
          {value.toFixed(decimals)}
          {unit ? ` ${unit}` : ''}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full"
      />
    </label>
  )
}

interface ReadoutChipProps {
  label: string
  value: string
  tone?: 'neutral' | 'blue' | 'emerald' | 'amber' | 'coral'
}

const TONE_MAP: Record<NonNullable<ReadoutChipProps['tone']>, string> = {
  neutral: 'bg-[#FFFFFF] border-[#DFE3EB] text-[#0B0C0E]',
  blue: 'bg-[#EBF4FF] border-[#D6E8FF] text-[#1D5D9B]',
  emerald: 'bg-[#EDF3EC] border-[#D6E5D4] text-[#2B5B2E]',
  amber: 'bg-[#FBF3DB] border-[#EFE2B8] text-[#8F5E00]',
  coral: 'bg-[#FDEBEC] border-[#F7D1D4] text-[#9F2F2D]',
}

export function ReadoutChip({ label, value, tone = 'neutral' }: ReadoutChipProps) {
  return (
    <div className={`rounded-lg border px-2.5 py-1.5 ${TONE_MAP[tone]}`}>
      <div className="text-[10px] uppercase tracking-[0.05em] opacity-75">{label}</div>
      <div className="font-mono tabular-nums text-xs font-semibold mt-0.5">{value}</div>
    </div>
  )
}
