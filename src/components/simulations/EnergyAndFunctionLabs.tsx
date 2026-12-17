import { useState } from 'react'
import type {
  EnergyMomentumLabConfig,
  FunctionExplorerLabConfig,
} from '../../types/curriculum'
import { LabFrame, ReadoutChip, SliderControl } from './LabPrimitives'

/* ============================================================================
 * 4. Energy & Momentum Lab: Bar Chart (K, Ug, Us, Wext, Eth) + Collision/F(t)
 * ========================================================================== */
export function EnergyMomentumLab({ config }: { config: EnergyMomentumLabConfig }) {
  const variant = config.variant ?? 'energy-bars'

  // Energy state
  const defM = config.defaults?.mass ?? 4
  const defV = config.defaults?.speed ?? 6
  const defH = config.defaults?.height ?? 3
  const defDx = config.defaults?.compression ?? 0.4
  const springK = config.defaults?.springK ?? 400
  const defWext = config.defaults?.wExt ?? 0

  const [mass, setMass] = useState(defM)
  const [speed, setSpeed] = useState(defV)
  const [height, setHeight] = useState(defH)
  const [dx, setDx] = useState(defDx)
  const [wExt, setWext] = useState(defWext)

  // Collision / Impulse state
  const defM1 = config.defaults?.m1 ?? 3
  const defV1 = config.defaults?.v1 ?? 6
  const defM2 = config.defaults?.m2 ?? 2
  const defV2 = config.defaults?.v2 ?? -2
  const defE = config.defaults?.restitution ?? 1

  const [m1, setM1] = useState(defM1)
  const [v1, setV1] = useState(defV1)
  const [m2, setM2] = useState(defM2)
  const [v2, setV2] = useState(defV2)
  const [restitution, setRestitution] = useState(defE)

  const reset = () => {
    setMass(defM)
    setSpeed(defV)
    setHeight(defH)
    setDx(defDx)
    setWext(defWext)
    setM1(defM1)
    setV1(defV1)
    setM2(defM2)
    setV2(defV2)
    setRestitution(defE)
  }

  const W = 520
  const H = 200

  if (variant === 'collision-impulse') {
    const pTotal = m1 * v1 + m2 * v2
    const v1Prime = (m1 * v1 + m2 * v2 - m2 * restitution * (v1 - v2)) / (m1 + m2)
    const v2Prime = (m1 * v1 + m2 * v2 + m1 * restitution * (v1 - v2)) / (m1 + m2)
    const impulseJ = m1 * (v1Prime - v1)
    const dt = 0.04
    const fAvg = Math.abs(impulseJ) / dt
    const keBefore = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2
    const keAfter = 0.5 * m1 * v1Prime * v1Prime + 0.5 * m2 * v2Prime * v2Prime

    // F(t) triangle impulse graph
    const padL = 48
    const padR = 20
    const padT = 22
    const padB = 30
    const plotW = W - padL - padR
    const plotH = H - padT - padB
    const fPeak = Math.max(100, 2 * fAvg)
    const peakY = padT + plotH * (1 - Math.min(1, fPeak / Math.max(1200, fPeak * 1.15)))

    return (
      <LabFrame title={config.title} caption={config.caption} onReset={reset}>
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto rounded-lg border border-[#EAEAEA] bg-[#FFFFFF]">
          {/* Axes */}
          <line x1={padL} y1={padT} x2={padL} y2={H - padB} stroke="#EAEAEA" strokeWidth="1" />
          <line x1={padL} y1={H - padB} x2={W - padR} y2={H - padB} stroke="#111111" strokeWidth="1.2" />

          {/* Shaded Impulse Area F(t) */}
          <polygon
            points={`${padL + 60},${H - padB} ${padL + plotW / 2},${peakY} ${W - padR - 60},${H - padB}`}
            fill="#EBF4FF"
            stroke="#1D5D9B"
            strokeWidth="2"
          />
          <text x={padL + plotW / 2} y={(peakY + H - padB) / 2 + 8} textAnchor="middle" fontSize="11" fill="#1D5D9B" fontFamily="monospace" fontWeight="600">
            Area = J = {Math.abs(impulseJ).toFixed(1)} N·s
          </text>
          <text x={padL + plotW / 2} y={peakY - 7} textAnchor="middle" fontSize="10" fill="#111111" fontFamily="monospace">
            F_peak ≈ {fPeak.toFixed(0)} N (Δt = {(dt * 1000).toFixed(0)} ms)
          </text>
          <text x={padL - 6} y={padT + 10} textAnchor="end" fontSize="9.5" fill="#6E6D6A" fontFamily="monospace">F (N)</text>
          <text x={W - padR} y={H - 10} textAnchor="end" fontSize="9.5" fill="#6E6D6A" fontFamily="monospace">t (s)</text>
        </svg>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3">
          <ReadoutChip label="Total p" value={`${pTotal.toFixed(1)} kg·m/s`} />
          <ReadoutChip label="v₁' / v₂'" value={`${v1Prime.toFixed(2)} / ${v2Prime.toFixed(2)}`} tone="blue" />
          <ReadoutChip label="Impulse |J|" value={`${Math.abs(impulseJ).toFixed(2)} N·s`} tone="amber" />
          <ReadoutChip label="KE Loss" value={`${Math.max(0, keBefore - keAfter).toFixed(1)} J`} tone={restitution === 1 ? 'emerald' : 'coral'} />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-3 pt-3 border-t border-[#EAEAEA]">
          <SliderControl label="m₁" value={m1} min={1} max={10} step={0.5} unit="kg" onChange={setM1} />
          <SliderControl label="v₁" value={v1} min={-10} max={10} step={0.5} unit="m/s" onChange={setV1} />
          <SliderControl label="m₂" value={m2} min={1} max={10} step={0.5} unit="kg" onChange={setM2} />
          <SliderControl label="v₂" value={v2} min={-10} max={10} step={0.5} unit="m/s" onChange={setV2} />
          <SliderControl label="Restitution e" value={restitution} min={0} max={1} step={0.1} onChange={setRestitution} />
        </div>
      </LabFrame>
    )
  }

  // Energy bars mode
  const g = 9.8
  const kE = 0.5 * mass * speed * speed
  const uG = mass * g * height
  const uS = 0.5 * springK * dx * dx
  const eTh = Math.max(0, -wExt)
  const wInput = Math.max(0, wExt)
  const totalE = kE + uG + uS + eTh

  const bars = [
    { label: 'K', value: kE, color: '#1D5D9B', bg: '#EBF4FF' },
    { label: 'U_g', value: uG, color: '#2B5B2E', bg: '#EDF3EC' },
    { label: 'U_s', value: uS, color: '#8F5E00', bg: '#FBF3DB' },
    { label: 'W_ext', value: wInput, color: '#111111', bg: '#F7F6F3' },
    { label: 'E_th', value: eTh, color: '#9F2F2D', bg: '#FDEBEC' },
  ]

  const maxBar = Math.max(250, ...bars.map((b) => b.value))
  const padL = 42
  const padB = 30
  const padT = 18
  const chartH = H - padT - padB

  return (
    <LabFrame title={config.title} caption={config.caption} onReset={reset}>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto rounded-lg border border-[#EAEAEA] bg-[#FFFFFF]">
        <line x1={padL} y1={H - padB} x2={W - 20} y2={H - padB} stroke="#111111" strokeWidth="1.2" />
        <line x1={padL} y1={padT} x2={padL} y2={H - padB} stroke="#EAEAEA" strokeWidth="1" />

        {bars.map((b, idx) => {
          const slotW = (W - padL - 20) / bars.length
          const barW = 48
          const x = padL + idx * slotW + (slotW - barW) / 2
          const bh = (b.value / maxBar) * chartH
          const y = H - padB - bh
          return (
            <g key={b.label}>
              <rect x={x} y={y} width={barW} height={Math.max(1, bh)} rx={4} fill={b.bg} stroke={b.color} strokeWidth="1.5" />
              <text x={x + barW / 2} y={y - 6} textAnchor="middle" fontSize="9.5" fill={b.color} fontFamily="monospace" fontWeight="600">
                {b.value.toFixed(0)} J
              </text>
              <text x={x + barW / 2} y={H - 12} textAnchor="middle" fontSize="10.5" fill="#111111" fontFamily="monospace">
                {b.label}
              </text>
            </g>
          )
        })}
      </svg>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3">
        <ReadoutChip label="Kinetic K" value={`${kE.toFixed(1)} J`} tone="blue" />
        <ReadoutChip label="Potential U_g+U_s" value={`${(uG + uS).toFixed(1)} J`} tone="emerald" />
        <ReadoutChip label="Thermal E_th" value={`${eTh.toFixed(1)} J`} tone="coral" />
        <ReadoutChip label="Total Energy" value={`${totalE.toFixed(1)} J`} />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-3 pt-3 border-t border-[#EAEAEA]">
        <SliderControl label="Mass m" value={mass} min={1} max={12} step={0.5} unit="kg" onChange={setMass} />
        <SliderControl label="Speed v" value={speed} min={0} max={15} step={0.5} unit="m/s" onChange={setSpeed} />
        <SliderControl label="Height h" value={height} min={0} max={10} step={0.5} unit="m" onChange={setHeight} />
        <SliderControl label="Spring Δx" value={dx} min={0} max={1.0} step={0.05} unit="m" onChange={setDx} />
        <SliderControl label="W_ext / Loss" value={wExt} min={-150} max={150} step={10} unit="J" onChange={setWext} />
      </div>
    </LabFrame>
  )
}

/* ============================================================================
 * 5. Function Explorer Lab: Parameterized Physics & Engineering Curves
 * ========================================================================== */
interface PresetMeta {
  pALabel: string
  pAMin: number
  pAMax: number
  pAStep: number
  pADef: number
  pBLabel: string
  pBMin: number
  pBMax: number
  pBStep: number
  pBDef: number
  xMin: number
  xMax: number
  opDef: number
  evalY: (x: number, a: number, b: number) => number
  regionNote?: (x: number, a: number, b: number) => string
}

const PRESETS: Record<FunctionExplorerLabConfig['preset'], PresetMeta> = {
  'stress-strain': {
    pALabel: 'Modulus E (GPa)',
    pAMin: 50,
    pAMax: 250,
    pAStep: 10,
    pADef: 200,
    pBLabel: 'Yield σ_y (MPa)',
    pBMin: 150,
    pBMax: 500,
    pBStep: 25,
    pBDef: 250,
    xMin: 0,
    xMax: 0.01,
    opDef: 0.001,
    evalY: (eps, E_gpa, sy) => {
      const epsY = sy / (E_gpa * 1000)
      if (eps <= epsY) return E_gpa * 1000 * eps
      return sy + 4000 * (eps - epsY) - 180000 * (eps - epsY) ** 2
    },
    regionNote: (eps, E_gpa, sy) =>
      eps <= sy / (E_gpa * 1000) ? 'Elastic Region (Hookean)' : 'Plastic / Yield Region',
  },
  'ohms-rc': {
    pALabel: 'Voltage V₀ (V)',
    pAMin: 3,
    pAMax: 24,
    pAStep: 1,
    pADef: 12,
    pBLabel: 'Time Constant τ (s)',
    pBMin: 0.5,
    pBMax: 5,
    pBStep: 0.5,
    pBDef: 2,
    xMin: 0,
    xMax: 10,
    opDef: 2,
    evalY: (t, v0, tau) => v0 * (1 - Math.exp(-t / tau)),
    regionNote: (t, _v0, tau) =>
      t >= tau ? `t ≥ τ (${((1 - Math.exp(-t / tau)) * 100).toFixed(0)}% charged)` : 'Rapid initial charging',
  },
  rotational: {
    pALabel: 'Init ω₀ (rad/s)',
    pAMin: 0,
    pAMax: 20,
    pAStep: 1,
    pADef: 4,
    pBLabel: 'Accel α (rad/s²)',
    pBMin: -4,
    pBMax: 6,
    pBStep: 0.5,
    pBDef: 2,
    xMin: 0,
    xMax: 8,
    opDef: 3,
    evalY: (t, w0, alpha) => w0 + alpha * t,
  },
  'inverse-square': {
    pALabel: 'Source Strength kQ',
    pAMin: 10,
    pAMax: 100,
    pAStep: 5,
    pADef: 40,
    pBLabel: 'Scale Factor',
    pBMin: 1,
    pBMax: 3,
    pBStep: 0.5,
    pBDef: 1,
    xMin: 0.5,
    xMax: 5,
    opDef: 1.5,
    evalY: (r, kq, scale) => (kq * scale) / (r * r),
  },
  'harmonic-wave': {
    pALabel: 'Amplitude A',
    pAMin: 0.5,
    pAMax: 5,
    pAStep: 0.5,
    pADef: 2,
    pBLabel: 'Freq ω (rad/s)',
    pBMin: 1,
    pBMax: 6,
    pBStep: 0.5,
    pBDef: 2.5,
    xMin: 0,
    xMax: 6,
    opDef: 1.2,
    evalY: (t, A, w) => A * Math.cos(w * t),
  },
  'linear-fit': {
    pALabel: 'Slope m',
    pAMin: -5,
    pAMax: 10,
    pAStep: 0.5,
    pADef: 2.5,
    pBLabel: 'Intercept b',
    pBMin: -10,
    pBMax: 10,
    pBStep: 1,
    pBDef: 1,
    xMin: 0,
    xMax: 10,
    opDef: 4,
    evalY: (x, m, b) => m * x + b,
  },
  'quadratic-fit': {
    pALabel: 'Coeff a',
    pAMin: 0.2,
    pAMax: 3,
    pAStep: 0.2,
    pADef: 1,
    pBLabel: 'Offset c',
    pBMin: -5,
    pBMax: 10,
    pBStep: 1,
    pBDef: 0,
    xMin: 0,
    xMax: 6,
    opDef: 3,
    evalY: (x, a, c) => a * x * x + c,
  },
}

export function FunctionExplorerLab({ config }: { config: FunctionExplorerLabConfig }) {
  const meta = PRESETS[config.preset]
  const defA = config.defaults?.paramA ?? meta.pADef
  const defB = config.defaults?.paramB ?? meta.pBDef
  const xMin = config.defaults?.xMin ?? meta.xMin
  const xMax = config.defaults?.xMax ?? meta.xMax
  const defOp = config.defaults?.operatingX ?? meta.opDef

  const [pA, setPA] = useState(defA)
  const [pB, setPB] = useState(defB)
  const [opX, setOpX] = useState(defOp)

  const reset = () => {
    setPA(defA)
    setPB(defB)
    setOpX(defOp)
  }

  const W = 520
  const H = 210
  const padL = 52
  const padR = 20
  const padT = 18
  const padB = 30
  const plotW = W - padL - padR
  const plotH = H - padT - padB

  const samples = 60
  const xs = Array.from({ length: samples + 1 }, (_, i) => xMin + (i / samples) * (xMax - xMin))
  const ys = xs.map((x) => meta.evalY(x, pA, pB))
  const yMin = Math.min(0, ...ys)
  const yMax = Math.max(1, ...ys) * 1.08

  const mapX = (x: number) => padL + ((x - xMin) / (xMax - xMin || 1)) * plotW
  const mapY = (y: number) => padT + plotH - ((y - yMin) / (yMax - yMin || 1)) * plotH

  const pathD = xs
    .map((x, idx) => `${idx === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(ys[idx]).toFixed(1)}`)
    .join(' ')

  const opY = meta.evalY(opX, pA, pB)
  const zeroY = mapY(0)
  const note = meta.regionNote?.(opX, pA, pB)

  return (
    <LabFrame title={config.title} caption={config.caption} onReset={reset}>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto rounded-lg border border-[#EAEAEA] bg-[#FFFFFF]">
        <rect x={padL} y={padT} width={plotW} height={plotH} fill="#FFFFFF" stroke="#EAEAEA" />
        {zeroY >= padT && zeroY <= padT + plotH && (
          <line x1={padL} y1={zeroY} x2={padL + plotW} y2={zeroY} stroke="#EAEAEA" strokeDasharray="3 3" />
        )}
        <path d={pathD} fill="none" stroke="#111111" strokeWidth="2.2" />

        {/* Operating point */}
        <line x1={mapX(opX)} y1={padT} x2={mapX(opX)} y2={padT + plotH} stroke="#1D5D9B" strokeDasharray="3 3" />
        <circle cx={mapX(opX)} cy={mapY(opY)} r="5" fill="#1D5D9B" stroke="#FFFFFF" strokeWidth="1.5" />

        <text x={padL - 6} y={padT + 10} textAnchor="end" fontSize="9.5" fill="#6E6D6A" fontFamily="monospace">
          {config.yLabel}
        </text>
        <text x={padL + plotW} y={H - 10} textAnchor="end" fontSize="9.5" fill="#6E6D6A" fontFamily="monospace">
          {config.xLabel} {config.xUnit ? `(${config.xUnit})` : ''}
        </text>
      </svg>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-3">
        <ReadoutChip
          label={config.xLabel}
          value={`${opX.toFixed(xMax <= 0.1 ? 4 : 2)} ${config.xUnit ?? ''}`}
        />
        <ReadoutChip
          label={config.yLabel}
          value={`${opY.toFixed(2)} ${config.yUnit ?? ''}`}
          tone="blue"
        />
        {note && <ReadoutChip label="Regime" value={note} tone="emerald" />}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3 pt-3 border-t border-[#EAEAEA]">
        <SliderControl label={meta.pALabel} value={pA} min={meta.pAMin} max={meta.pAMax} step={meta.pAStep} onChange={setPA} />
        <SliderControl label={meta.pBLabel} value={pB} min={meta.pBMin} max={meta.pBMax} step={meta.pBStep} onChange={setPB} />
        <SliderControl
          label={`Point ${config.xLabel}`}
          value={opX}
          min={xMin}
          max={xMax}
          step={(xMax - xMin) / 40}
          unit={config.xUnit}
          onChange={setOpX}
        />
      </div>
    </LabFrame>
  )
}
