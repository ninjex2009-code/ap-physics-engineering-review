import type { FormulaEntry, UnitData } from '../types/curriculum'
import { unit1 } from './unit1'
import { unit2 } from './unit2'
import { unit3 } from './unit3'
import { unit4 } from './unit4'
import { unit5 } from './unit5'

export const UNITS: UnitData[] = [unit1, unit2, unit3, unit4, unit5]

export const FORMULA_SHEET: FormulaEntry[] = [
  // Unit 1: Kinematics & Linearization
  {
    id: 'f-u1-1',
    unitId: 'unit-1',
    category: '1D Kinematics',
    name: 'Velocity-Time Relation',
    equation: String.raw`$v_f = v_0 + a t$`,
    notes: String.raw`Constant acceleration $a$; slope of $v(t)$ equals $a$.`,
  },
  {
    id: 'f-u1-2',
    unitId: 'unit-1',
    category: '1D Kinematics',
    name: 'Position-Time Relation',
    equation: String.raw`$\Delta x = v_0 t + \frac{1}{2} a t^2$`,
    notes: String.raw`Equals the signed area under the $v(t)$ curve from $0$ to $t$.`,
  },
  {
    id: 'f-u1-3',
    unitId: 'unit-1',
    category: '1D Kinematics',
    name: 'Time-Independent Kinematics',
    equation: String.raw`$v_f^2 = v_0^2 + 2 a \Delta x$`,
    notes: String.raw`Useful when time $t$ is unknown; linearizes $v_f^2$ vs. $\Delta x$ with slope $2a$.`,
  },
  {
    id: 'f-u1-4',
    unitId: 'unit-1',
    category: '3D Displacement',
    name: 'Euclidean Displacement Magnitude',
    equation: String.raw`$\|\Delta \vec{r}\| = \sqrt{\Delta x^2 + \Delta y^2 + \Delta z^2}$`,
    notes: String.raw`Used for 3D gravity-car and spatial displacement vectors.`,
  },

  // Unit 2: 2D Projectiles & Azimuth
  {
    id: 'f-u2-1',
    unitId: 'unit-2',
    category: '2D Projectiles',
    name: 'Launch Velocity Components',
    equation: String.raw`$v_{0x} = v_0 \cos\theta, \quad v_{0y} = v_0 \sin\theta$`,
    notes: String.raw`Horizontal velocity $v_x$ stays constant ($a_x = 0$); vertical $a_y = -g$.`,
  },
  {
    id: 'f-u2-2',
    unitId: 'unit-2',
    category: '2D Projectiles',
    name: 'Symmetric Level-Ground Range',
    equation: String.raw`$R = \frac{v_0^2 \sin(2\theta)}{g}$`,
    notes: String.raw`Valid only when $\Delta y = 0$. Complementary angles ($\theta$ and $90^\circ - \theta$) give equal range.`,
  },
  {
    id: 'f-u2-3',
    unitId: 'unit-2',
    category: 'Relative Motion',
    name: 'Relative Velocity Vector Sum',
    equation: String.raw`$\vec{v}_{B/G} = \vec{v}_{B/W} + \vec{v}_{W/G}$`,
    notes: String.raw`Crossing time depends only on the perpendicular river-width component.`,
  },
  {
    id: 'f-u2-4',
    unitId: 'unit-2',
    category: 'Azimuth Targeting',
    name: 'Compass Azimuth Bearing',
    equation: String.raw`$\Delta E = R\sin\phi, \quad \Delta N = R\cos\phi$`,
    notes: String.raw`Azimuth $\phi$ is measured clockwise from North ($000^\circ$ to $360^\circ$).`,
  },

  // Unit 3: Forces, Inclines & Statics
  {
    id: 'f-u3-1',
    unitId: 'unit-3',
    category: 'Dynamics',
    name: "Newton's Second Law & Systems",
    equation: String.raw`$a_{\text{sys}} = \frac{\sum F_{\text{ext}}}{m_{\text{total}}}$`,
    notes: String.raw`Internal tensions cancel when treating connected blocks as one system.`,
  },
  {
    id: 'f-u3-2',
    unitId: 'unit-3',
    category: 'Friction & Inclines',
    name: 'Incline Weight Components & Friction',
    equation: String.raw`$F_{g\parallel} = mg\sin\theta, \quad F_N = mg\cos\theta, \quad f_k = \mu_k F_N$`,
    notes: String.raw`On a flat incline with no other vertical forces, $F_N = mg\cos\theta$.`,
  },
  {
    id: 'f-u3-3',
    unitId: 'unit-3',
    category: 'Apparent Weight',
    name: 'Elevator Normal Force',
    equation: String.raw`$F_N = m(g + a_y)$`,
    notes: String.raw`Upward acceleration ($a_y > 0$) increases apparent weight; downward acceleration decreases it.`,
  },
  {
    id: 'f-u3-4',
    unitId: 'unit-3',
    category: 'Statics & Bridges',
    name: 'Static Equilibrium & Bridge Efficiency',
    equation: String.raw`$\sum \vec{F} = 0, \quad \sum \tau = 0, \quad \eta_{\text{bridge}} = \frac{F_{\text{load}}}{W_{\text{bridge}}}$`,
    notes: String.raw`Mechanical advantage: $\text{IMA} = d_E / d_R$, $\text{AMA} = F_R / F_E$.`,
  },

  // Unit 4: Circular Motion & Gravitation
  {
    id: 'f-u4-1',
    unitId: 'unit-4',
    category: 'Uniform Circular Motion',
    name: 'Centripetal Acceleration & Force',
    equation: String.raw`$a_c = \frac{v^2}{r} = \omega^2 r, \quad \sum F_c = \frac{m v^2}{r}$`,
    notes: String.raw`Net radial force points toward the center of the circle; $v = 2\pi r / T$.`,
  },
  {
    id: 'f-u4-2',
    unitId: 'unit-4',
    category: 'Uniform Circular Motion',
    name: 'Flat Curve Maximum Speed',
    equation: String.raw`$v_{\max} = \sqrt{\mu_s g r}$`,
    notes: String.raw`Static friction provides the inward centripetal force.`,
  },
  {
    id: 'f-u4-3',
    unitId: 'unit-4',
    category: 'Gravitation',
    name: 'Universal Gravitation & Field Strength',
    equation: String.raw`$F_g = \frac{G m_1 m_2}{r^2}, \quad g = \frac{G M}{r^2}$`,
    notes: String.raw`Inverse-square law: doubling $r$ reduces $F_g$ and $g$ to $1/4$.`,
  },
  {
    id: 'f-u4-4',
    unitId: 'unit-4',
    category: 'Gravitation',
    name: 'Gravitational Potential Energy',
    equation: String.raw`$U_g = -\frac{G m_1 m_2}{r}$`,
    notes: String.raw`Zero reference at $r \to \infty$; becomes less negative as separation $r$ increases.`,
  },

  // Unit 5: Work, Energy, Momentum & Rotation
  {
    id: 'f-u5-1',
    unitId: 'unit-5',
    category: 'Work & Energy',
    name: 'Work & Work-Energy Theorem',
    equation: String.raw`$W = F d \cos\theta, \quad W_{\text{net}} = \Delta K = \frac{1}{2} m v_f^2 - \frac{1}{2} m v_0^2$`,
    notes: String.raw`Work also equals the signed area under an $F(x)$ graph.`,
  },
  {
    id: 'f-u5-2',
    unitId: 'unit-5',
    category: 'Energy Conservation',
    name: 'Mechanical Energy & Springs',
    equation: String.raw`$K_i + U_{gi} + U_{si} + W_{\text{ext}} = K_f + U_{gf} + U_{sf}, \quad U_s = \frac{1}{2} k x^2$`,
    notes: String.raw`Include $W_{\text{ext}} = -f_k d$ when kinetic friction dissipates energy.`,
  },
  {
    id: 'f-u5-3',
    unitId: 'unit-5',
    category: 'Momentum & Impulse',
    name: 'Impulse-Momentum Theorem',
    equation: String.raw`$\vec{J} = \vec{F}_{\text{avg}} \Delta t = \Delta \vec{p} = m\vec{v}_f - m\vec{v}_i$`,
    notes: String.raw`Total momentum is conserved in isolated collisions ($\sum \vec{p}_i = \sum \vec{p}_f$).`,
  },
  {
    id: 'f-u5-4',
    unitId: 'unit-5',
    category: 'Rotational Dynamics',
    name: 'Torque & Rotational Second Law',
    equation: String.raw`$\tau = r F \sin\theta, \quad \sum \tau = I \alpha, \quad K_{\text{rot}} = \frac{1}{2} I \omega^2$`,
    notes: String.raw`Rolling without slipping links $v_{\text{cm}} = \omega R$ and $a_{\text{cm}} = \alpha R$.`,
  },
]
