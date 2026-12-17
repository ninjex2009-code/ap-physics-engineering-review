import { useState } from 'react'
import type {
  FbdStaticsLabConfig,
  KinematicsLabConfig,
  ProjectileLabConfig,
} from '../../types/curriculum'
import { LabFrame, ReadoutChip, SliderControl } from './LabPrimitives'

/* ============================================================================
 * 1. Kinematics Motion Lab: Linked x(t), v(t), a(t)
 * ========================================================================== */
export function KinematicsLab({ config }: { config: KinematicsLabConfig }) {
  const defX0 = config.defaults?.x0 ?? 0
  const defV0 = config.defaults?.v0 ?? 6
  const defA = config.defaults?.a ?? -2
  const tMax = config.defaults?.tMax ?? 6
  const defT = config.defaults?.t ?? 2.5

  const [x0, setX0] = useState(defX0)
  const [v0, setV0] = useState(defV0)
  const [a, setA] = useState(defA)
  const [t, setT] = useState(defT)

  const reset = () => {
    setX0(defX0)
    setV0(defV0)
    setA(defA)
    setT(defT)
  }

  const W = 520
  const H = 260
  const padL = 60
  const padR = 16
  const plotW = W - padL - padR
  const rows = [
    { label: 'x (m)', yTop: 10, h: 68 },
    { label: 'v (m/s)', yTop: 94, h: 68 },
    { label: 'a (m/s²)', yTop: 178, h: 58 },
  ]

  const samples = 48
  const ts = Array.from({ length: samples + 1 }, (_, i) => (i / samples) * tMax)
  const xs = ts.map((ti) => x0 + v0 * ti + 0.5 * a * ti * ti)
  const vs = ts.map((ti) => v0 + a * ti)

  const xMin = Math.min(-5, ...xs)
  const xMax = Math.max(15, ...xs)
  const vMin = Math.min(-10, ...vs)
  const vMax = Math.max(10, ...vs)
  const aMin = -6
  const aMax = 6

  const mapX = (ti: number) => padL + (ti / tMax) * plotW
  const mapY = (val: number, min: number, max: number, yTop: number, h: number) => {
    const span = max - min || 1
    return yTop + h - ((val - min) / span) * h
  }

  const xAtT = x0 + v0 * t + 0.5 * a * t * t
  const vAtT = v0 + a * t
  const disp = xAtT - x0

  const xPath = ts
    .map((ti, idx) => `${idx === 0 ? 'M' : 'L'} ${mapX(ti).toFixed(1)} ${mapY(xs[idx], xMin, xMax, rows[0].yTop, rows[0].h).toFixed(1)}`)
    .join(' ')
  const vPath = ts
    .map((ti, idx) => `${idx === 0 ? 'M' : 'L'} ${mapX(ti).toFixed(1)} ${mapY(vs[idx], vMin, vMax, rows[1].yTop, rows[1].h).toFixed(1)}`)
    .join(' ')
  const aY = mapY(a, aMin, aMax, rows[2].yTop, rows[2].h)

  const vZeroY = mapY(0, vMin, vMax, rows[1].yTop, rows[1].h)
  const vAreaPoints = [
    `${mapX(0).toFixed(1)},${vZeroY.toFixed(1)}`,
    ...ts
      .filter((ti) => ti <= t + 1e-6)
      .map((ti) => `${mapX(ti).toFixed(1)},${mapY(v0 + a * ti, vMin, vMax, rows[1].yTop, rows[1].h).toFixed(1)}`),
    `${mapX(t).toFixed(1)},${mapY(vAtT, vMin, vMax, rows[1].yTop, rows[1].h).toFixed(1)}`,
    `${mapX(t).toFixed(1)},${vZeroY.toFixed(1)}`,
  ].join(' ')

  // Tangent line segment on x(t)
  const dtTan = 0.8
  const t1 = Math.max(0, t - dtTan)
  const t2 = Math.min(tMax, t + dtTan)
  const x1 = xAtT + vAtT * (t1 - t)
  const x2 = xAtT + vAtT * (t2 - t)

  const curX = mapX(t)
  const curXY = mapY(xAtT, xMin, xMax, rows[0].yTop, rows[0].h)
  const curVY = mapY(vAtT, vMin, vMax, rows[1].yTop, rows[1].h)

  return (
    <LabFrame title={config.title} caption={config.caption} onReset={reset}>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto rounded-lg border border-[#EAEAEA] bg-[#FBFBFA]">
        {rows.map((r, i) => {
          const zeroVal = i === 0 ? mapY(0, xMin, xMax, r.yTop, r.h) : i === 1 ? vZeroY : mapY(0, aMin, aMax, r.yTop, r.h)
          return (
            <g key={r.label}>
              <rect x={padL} y={r.yTop} width={plotW} height={r.h} fill="#FFFFFF" stroke="#EAEAEA" />
              {zeroVal >= r.yTop && zeroVal <= r.yTop + r.h && (
                <line x1={padL} y1={zeroVal} x2={padL + plotW} y2={zeroVal} stroke="#EAEAEA" strokeDasharray="3 3" />
              )}
              <text x={padL - 6} y={r.yTop + r.h / 2 + 3} textAnchor="end" fontSize="10" fill="#6E6D6A" fontFamily="monospace">
                {r.label}
              </text>
            </g>
          )
        })}

        {/* Shaded displacement area under v(t) */}
        <polygon points={vAreaPoints} fill="#EBF4FF" opacity={0.85} />

        {/* Curves */}
        <path d={xPath} fill="none" stroke="#111111" strokeWidth="2" />
        <path d={vPath} fill="none" stroke="#1D5D9B" strokeWidth="2" />
        <line x1={padL} y1={aY} x2={padL + plotW} y2={aY} stroke="#2B5B2E" strokeWidth="2" />

        {/* Tangent line on x(t) */}
        <line
          x1={mapX(t1)}
          y1={mapY(x1, xMin, xMax, rows[0].yTop, rows[0].h)}
          x2={mapX(t2)}
          y2={mapY(x2, xMin, xMax, rows[0].yTop, rows[0].h)}
          stroke="#9F2F2D"
          strokeWidth="1.75"
          strokeDasharray="4 2"
        />

        {/* Scrubbable time vertical hairline */}
        <line x1={curX} y1={10} x2={curX} y2={236} stroke="#6E6D6A" strokeWidth="1" strokeDasharray="2 2" />
        <circle cx={curX} cy={curXY} r="4" fill="#111111" />
        <circle cx={curX} cy={curVY} r="4" fill="#1D5D9B" />
        <circle cx={curX} cy={aY} r="4" fill="#2B5B2E" />

        <text x={padL} y={252} fontSize="10" fill="#6E6D6A" fontFamily="monospace">0 s</text>
        <text x={curX} y={252} textAnchor="middle" fontSize="10" fill="#111111" fontFamily="monospace">
          t={t.toFixed(1)}s
        </text>
        <text x={padL + plotW} y={252} textAnchor="end" fontSize="10" fill="#6E6D6A" fontFamily="monospace">
          {tMax} s
        </text>
      </svg>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3">
        <ReadoutChip label="x(t)" value={`${xAtT.toFixed(2)} m`} />
        <ReadoutChip label="v(t) [slope]" value={`${vAtT.toFixed(2)} m/s`} tone="blue" />
        <ReadoutChip label="Δx [area]" value={`${disp.toFixed(2)} m`} tone="blue" />
        <ReadoutChip label="a(t)" value={`${a.toFixed(2)} m/s²`} tone="emerald" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3 pt-3 border-t border-[#EAEAEA]">
        <SliderControl label="x₀" value={x0} min={-10} max={10} step={1} unit="m" onChange={setX0} />
        <SliderControl label="v₀" value={v0} min={-10} max={12} step={0.5} unit="m/s" onChange={setV0} />
        <SliderControl label="a" value={a} min={-5} max={5} step={0.5} unit="m/s²" onChange={setA} />
        <SliderControl label="Time t" value={t} min={0} max={tMax} step={0.1} unit="s" onChange={setT} />
      </div>
    </LabFrame>
  )
}

/* ============================================================================
 * 2. Projectile Lab: 2D Trajectory + vx/vy Vectors
 * ========================================================================== */
export function ProjectileLab({ config }: { config: ProjectileLabConfig }) {
  const defV0 = config.defaults?.v0 ?? 22
  const defTheta = config.defaults?.theta ?? 42
  const defY0 = config.defaults?.y0 ?? 0
  const g = config.defaults?.g ?? 9.8

  const [v0, setV0] = useState(defV0)
  const [theta, setTheta] = useState(defTheta)
  const [y0, setY0] = useState(defY0)
  const [frac, setFrac] = useState(0.45)

  const reset = () => {
    setV0(defV0)
    setTheta(defTheta)
    setY0(defY0)
    setFrac(0.45)
  }

  const rad = (theta * Math.PI) / 180
  const vx = v0 * Math.cos(rad)
  const vy0 = v0 * Math.sin(rad)

  const tFlight = (vy0 + Math.sqrt(vy0 * vy0 + 2 * g * y0)) / g
  const range = vx * tFlight
  const tPeak = vy0 / g
  const maxHeight = y0 + (vy0 * vy0) / (2 * g)

  const W = 520
  const H = 220
  const padL = 42
  const padR = 20
  const padT = 18
  const padB = 28

  const xMaxPlot = Math.max(40, Math.ceil(range / 10) * 10)
  const yMaxPlot = Math.max(20, Math.ceil(maxHeight / 5) * 5 + 5)

  const mapX = (x: number) => padL + (x / xMaxPlot) * (W - padL - padR)
  const mapY = (y: number) => H - padB - (y / yMaxPlot) * (H - padT - padB)

  const steps = 48
  const pathD = Array.from({ length: steps + 1 }, (_, i) => {
    const ti = (i / steps) * tFlight
    const xi = vx * ti
    const yi = y0 + vy0 * ti - 0.5 * g * ti * ti
    return `${i === 0 ? 'M' : 'L'} ${mapX(xi).toFixed(1)} ${mapY(Math.max(0, yi)).toFixed(1)}`
  }).join(' ')

  const tCur = frac * tFlight
  const xCur = vx * tCur
  const yCur = Math.max(0, y0 + vy0 * tCur - 0.5 * g * tCur * tCur)
  const vyCur = vy0 - g * tCur

  const cx = mapX(xCur)
  const cy = mapY(yCur)
  const vecScale = 1.6

  const xPeak = vx * tPeak
  const pxPeak = mapX(xPeak)
  const pyPeak = mapY(maxHeight)

  return (
    <LabFrame title={config.title} caption={config.caption} onReset={reset}>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto rounded-lg border border-[#EAEAEA] bg-[#FFFFFF]">
        <defs>
          <marker id="arrow-blue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#1D5D9B" />
          </marker>
          <marker id="arrow-coral" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#9F2F2D" />
          </marker>
        </defs>

        {/* Ground & Axes */}
        <line x1={padL} y1={mapY(0)} x2={W - padR} y2={mapY(0)} stroke="#111111" strokeWidth="1.2" />
        <line x1={padL} y1={padT} x2={padL} y2={mapY(0)} stroke="#EAEAEA" strokeWidth="1" />

        {/* Trajectory */}
        <path d={pathD} fill="none" stroke="#111111" strokeWidth="2" />

        {/* Peak marker */}
        <line x1={pxPeak} y1={pyPeak} x2={pxPeak} y2={mapY(0)} stroke="#EAEAEA" strokeDasharray="3 3" />
        <circle cx={pxPeak} cy={pyPeak} r="3" fill="#6E6D6A" />
        <text x={pxPeak} y={pyPeak - 7} textAnchor="middle" fontSize="9.5" fill="#6E6D6A" fontFamily="monospace">
          H={maxHeight.toFixed(1)}m
        </text>

        {/* Range marker */}
        <circle cx={mapX(range)} cy={mapY(0)} r="3.5" fill="#2B5B2E" />
        <text x={mapX(range)} y={mapY(0) + 14} textAnchor="middle" fontSize="9.5" fill="#2B5B2E" fontFamily="monospace">
          R={range.toFixed(1)}m
        </text>

        {/* Current projectile + vx / vy vectors */}
        <line
          x1={cx}
          y1={cy}
          x2={cx + vx * vecScale}
          y2={cy}
          stroke="#1D5D9B"
          strokeWidth="2"
          markerEnd="url(#arrow-blue)"
        />
        {Math.abs(vyCur) > 0.5 && (
          <line
            x1={cx}
            y1={cy}
            x2={cx}
            y2={cy - vyCur * vecScale}
            stroke="#9F2F2D"
            strokeWidth="2"
            markerEnd="url(#arrow-coral)"
          />
        )}
        <circle cx={cx} cy={cy} r="5" fill="#111111" />

        <text x={padL} y={padT + 10} fontSize="9.5" fill="#6E6D6A" fontFamily="monospace">
          y_max={yMaxPlot}m
        </text>
      </svg>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3">
        <ReadoutChip label="Max Height H" value={`${maxHeight.toFixed(2)} m`} />
        <ReadoutChip label="Flight Time T" value={`${tFlight.toFixed(2)} s`} tone="blue" />
        <ReadoutChip label="Range R" value={`${range.toFixed(2)} m`} tone="emerald" />
        <ReadoutChip label="vₓ / vᵧ(t)" value={`${vx.toFixed(1)} / ${vyCur.toFixed(1)}`} tone="coral" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3 pt-3 border-t border-[#EAEAEA]">
        <SliderControl label="v₀" value={v0} min={8} max={35} step={1} unit="m/s" onChange={setV0} />
        <SliderControl label="Angle θ" value={theta} min={10} max={80} step={1} unit="°" onChange={setTheta} />
        <SliderControl label="Start y₀" value={y0} min={0} max={15} step={1} unit="m" onChange={setY0} />
        <SliderControl label="Flight %" value={Math.round(frac * 100)} min={0} max={100} step={1} unit="%" onChange={(v) => setFrac(v / 100)} />
      </div>
    </LabFrame>
  )
}

/* ============================================================================
 * 3. FBD / Statics / Simple Machines Lab
 * ========================================================================== */
export function FbdStaticsLab({ config }: { config: FbdStaticsLabConfig }) {
  const variant = config.variant ?? 'incline'
  const defMass = config.defaults?.mass ?? 12
  const defTheta = config.defaults?.theta ?? 30
  const defMu = config.defaults?.mu ?? 0.2
  const defEffortArm = config.defaults?.effortArm ?? 3.0
  const defResArm = config.defaults?.resistanceArm ?? 1.0
  const defStrands = config.defaults?.pulleyStrands ?? 4

  const [mass, setMass] = useState(defMass)
  const [theta, setTheta] = useState(defTheta)
  const [mu, setMu] = useState(defMu)
  const [effortArm, setEffortArm] = useState(defEffortArm)
  const [resArm, setResArm] = useState(defResArm)
  const [strands, setStrands] = useState(defStrands)

  const reset = () => {
    setMass(defMass)
    setTheta(defTheta)
    setMu(defMu)
    setEffortArm(defEffortArm)
    setResArm(defResArm)
    setStrands(defStrands)
  }

  const g = 9.8
  const W = 520
  const H = 200

  if (variant === 'lever') {
    const loadF = mass * g
    const ima = effortArm / resArm
    const frictionFactor = 1 + mu * 0.5
    const effortF = (loadF / ima) * frictionFactor
    const ama = loadF / effortF
    const eff = (ama / ima) * 100

    const fulcrumX = 240
    const beamY = 115
    const pxPerM = 55
    const leftX = Math.max(40, fulcrumX - resArm * pxPerM)
    const rightX = Math.min(480, fulcrumX + effortArm * pxPerM)

    return (
      <LabFrame title={config.title} caption={config.caption} onReset={reset}>
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto rounded-lg border border-[#EAEAEA] bg-[#FFFFFF]">
          <defs>
            <marker id="fbd-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#111111" />
            </marker>
            <marker id="fbd-blue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#1D5D9B" />
            </marker>
          </defs>
          {/* Fulcrum */}
          <polygon points={`${fulcrumX},${beamY + 4} ${fulcrumX - 18},${beamY + 34} ${fulcrumX + 18},${beamY + 34}`} fill="#F7F6F3" stroke="#111111" strokeWidth="1.5" />
          {/* Lever beam */}
          <line x1={leftX} y1={beamY} x2={rightX} y2={beamY} stroke="#111111" strokeWidth="5" strokeLinecap="round" />
          {/* Load Force */}
          <line x1={leftX} y1={beamY - 56} x2={leftX} y2={beamY - 6} stroke="#111111" strokeWidth="2.2" markerEnd="url(#fbd-arrow)" />
          <text x={leftX} y={beamY - 64} textAnchor="middle" fontSize="10" fill="#111111" fontFamily="monospace">
            F_R={loadF.toFixed(0)}N
          </text>
          {/* Effort Force */}
          <line x1={rightX} y1={beamY - 46} x2={rightX} y2={beamY - 6} stroke="#1D5D9B" strokeWidth="2.2" markerEnd="url(#fbd-blue)" />
          <text x={rightX} y={beamY - 54} textAnchor="middle" fontSize="10" fill="#1D5D9B" fontFamily="monospace">
            F_E={effortF.toFixed(0)}N
          </text>
          {/* Arm labels */}
          <text x={(leftX + fulcrumX) / 2} y={beamY + 18} textAnchor="middle" fontSize="10" fill="#6E6D6A" fontFamily="monospace">
            d_R={resArm.toFixed(1)}m
          </text>
          <text x={(rightX + fulcrumX) / 2} y={beamY + 18} textAnchor="middle" fontSize="10" fill="#6E6D6A" fontFamily="monospace">
            d_E={effortArm.toFixed(1)}m
          </text>
        </svg>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3">
          <ReadoutChip label="IMA (d_E/d_R)" value={ima.toFixed(2)} />
          <ReadoutChip label="AMA (F_R/F_E)" value={ama.toFixed(2)} tone="blue" />
          <ReadoutChip label="Efficiency η" value={`${eff.toFixed(1)}%`} tone="emerald" />
          <ReadoutChip label="Στ (Balanced)" value="0.0 N·m" tone="amber" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3 pt-3 border-t border-[#EAEAEA]">
          <SliderControl label="Load Mass" value={mass} min={2} max={30} step={1} unit="kg" onChange={setMass} />
          <SliderControl label="Effort Arm d_E" value={effortArm} min={0.5} max={4} step={0.25} unit="m" onChange={setEffortArm} />
          <SliderControl label="Load Arm d_R" value={resArm} min={0.5} max={3} step={0.25} unit="m" onChange={setResArm} />
          <SliderControl label="Pivot Loss μ" value={mu} min={0} max={0.5} step={0.05} onChange={setMu} />
        </div>
      </LabFrame>
    )
  }

  if (variant === 'pulley') {
    const loadF = mass * g
    const ima = strands
    const effortF = (loadF / ima) * (1 + mu * 0.6)
    const ama = loadF / effortF
    const eff = (ama / ima) * 100

    return (
      <LabFrame title={config.title} caption={config.caption} onReset={reset}>
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto rounded-lg border border-[#EAEAEA] bg-[#FFFFFF]">
          <line x1={160} y1={24} x2={360} y2={24} stroke="#111111" strokeWidth="2.5" />
          <circle cx={240} cy={52} r={18} fill="#FBFBFA" stroke="#111111" strokeWidth="1.8" />
          <circle cx={240} cy={120} r={18} fill="#FBFBFA" stroke="#111111" strokeWidth="1.8" />
          {Array.from({ length: strands }, (_, i) => {
            const x = 224 + (i * 32) / Math.max(1, strands - 1)
            return <line key={i} x1={x} y1={52} x2={x} y2={120} stroke="#1D5D9B" strokeWidth="1.5" />
          })}
          <rect x={218} y={144} width={44} height={32} rx={4} fill="#F7F6F3" stroke="#111111" strokeWidth="1.5" />
          <text x={240} y={164} textAnchor="middle" fontSize="10" fill="#111111" fontFamily="monospace">
            {loadF.toFixed(0)}N
          </text>
          <line x1={310} y1={52} x2={310} y2={135} stroke="#9F2F2D" strokeWidth="2" />
          <text x={324} y={100} fontSize="10" fill="#9F2F2D" fontFamily="monospace">
            F_E={effortF.toFixed(1)}N
          </text>
        </svg>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3">
          <ReadoutChip label="IMA (Strands)" value={ima.toFixed(0)} />
          <ReadoutChip label="AMA (F_R/F_E)" value={ama.toFixed(2)} tone="blue" />
          <ReadoutChip label="Efficiency η" value={`${eff.toFixed(1)}%`} tone="emerald" />
          <ReadoutChip label="Effort F_E" value={`${effortF.toFixed(1)} N`} tone="coral" />
        </div>

        <div className="grid grid-cols-3 gap-3 mt-3 pt-3 border-t border-[#EAEAEA]">
          <SliderControl label="Load Mass" value={mass} min={5} max={50} step={1} unit="kg" onChange={setMass} />
          <SliderControl label="Supporting Strands" value={strands} min={1} max={6} step={1} onChange={setStrands} />
          <SliderControl label="Sheave Friction μ" value={mu} min={0} max={0.5} step={0.05} onChange={setMu} />
        </div>
      </LabFrame>
    )
  }

  // Default: incline / truss FBD
  const rad = (theta * Math.PI) / 180
  const fg = mass * g
  const fn = fg * Math.cos(rad)
  const fGravParallel = fg * Math.sin(rad)
  const fFrictionMax = mu * fn
  const netParallel = Math.max(0, fGravParallel - fFrictionMax)
  const inEquilibrium = fGravParallel <= fFrictionMax
  const ima = 1 / Math.max(0.05, Math.sin(rad))
  const effortIdeal = fg * Math.sin(rad)
  const effortActual = effortIdeal + fFrictionMax
  const ama = fg / Math.max(0.1, effortActual)
  const eff = (ama / ima) * 100

  const baseX1 = 120
  const baseX2 = 400
  const baseY = 165
  const topY = baseY - (baseX2 - baseX1) * Math.tan(Math.min(rad, 0.72))
  const midX = (baseX1 + baseX2) / 2
  const midY = (baseY + topY) / 2

  return (
    <LabFrame title={config.title} caption={config.caption} onReset={reset}>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto rounded-lg border border-[#EAEAEA] bg-[#FFFFFF]">
        <defs>
          <marker id="inc-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#111111" />
          </marker>
          <marker id="inc-blue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#1D5D9B" />
          </marker>
          <marker id="inc-coral" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#9F2F2D" />
          </marker>
        </defs>

        {/* Ramp */}
        <polygon points={`${baseX1},${baseY} ${baseX2},${baseY} ${baseX2},${topY}`} fill="#F7F6F3" stroke="#111111" strokeWidth="1.5" />
        <text x={baseX1 + 36} y={baseY - 8} fontSize="10" fill="#6E6D6A" fontFamily="monospace">
          θ={theta}°
        </text>

        {/* Block */}
        <g transform={`translate(${midX}, ${midY}) rotate(${-theta})`}>
          <rect x={-18} y={-24} width={36} height={24} rx={3} fill="#FFFFFF" stroke="#111111" strokeWidth="1.8" />
          {/* Normal force N */}
          <line x1={0} y1={-12} x2={0} y2={-62} stroke="#1D5D9B" strokeWidth="2" markerEnd="url(#inc-blue)" />
          <text x={6} y={-56} fontSize="9.5" fill="#1D5D9B" fontFamily="monospace">N={fn.toFixed(0)}N</text>
          {/* Friction up-slope */}
          {mu > 0 && (
            <>
              <line x1={0} y1={-12} x2={46} y2={-12} stroke="#9F2F2D" strokeWidth="2" markerEnd="url(#inc-coral)" />
              <text x={48} y={-15} fontSize="9.5" fill="#9F2F2D" fontFamily="monospace">f={fFrictionMax.toFixed(0)}N</text>
            </>
          )}
        </g>

        {/* Gravity straight down */}
        <line x1={midX} y1={midY - 12} x2={midX} y2={midY + 42} stroke="#111111" strokeWidth="2" markerEnd="url(#inc-arrow)" />
        <text x={midX + 8} y={midY + 38} fontSize="9.5" fill="#111111" fontFamily="monospace">mg={fg.toFixed(0)}N</text>
      </svg>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3">
        <ReadoutChip label="mg sinθ" value={`${fGravParallel.toFixed(1)} N`} />
        <ReadoutChip label="Equilibrium" value={inEquilibrium ? 'Static (ΣF=0)' : `Slides (${netParallel.toFixed(1)} N)`} tone={inEquilibrium ? 'emerald' : 'coral'} />
        <ReadoutChip label="Ramp IMA / AMA" value={`${ima.toFixed(2)} / ${ama.toFixed(2)}`} tone="blue" />
        <ReadoutChip label="Efficiency η" value={`${eff.toFixed(1)}%`} tone="amber" />
      </div>

      <div className="grid grid-cols-3 gap-3 mt-3 pt-3 border-t border-[#EAEAEA]">
        <SliderControl label="Mass m" value={mass} min={2} max={30} step={1} unit="kg" onChange={setMass} />
        <SliderControl label="Incline θ" value={theta} min={5} max={50} step={1} unit="°" onChange={setTheta} />
        <SliderControl label="Friction μ" value={mu} min={0} max={0.8} step={0.05} onChange={setMu} />
      </div>
    </LabFrame>
  )
}
