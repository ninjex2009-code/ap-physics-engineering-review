import type { UnitData } from '../types/curriculum'

export const unit4: UnitData = {
  id: 'unit-4',
  number: 4,
  title: 'Circular Motion & Universal Gravitation',
  subtitle:
    'Centripetal acceleration, flat curves, vertical loops & Ferris wheels, gravitational fields, binary stars & orbital $U_g$',
  estimatedMinutes: 20,
  canvasSources: [
    '188540: AP_UCM_2026.pptx.pdf (61 slides) & AP_UNIT_4_UCM_2019.pptx',
    '188540: UCM_class_problems_key.pdf & WB 3.F Horizontal Circles',
    '188540: SG_ExperimentalDesignUCMFRQ2026.pdf',
    'AP Classroom: R1 Q2, Q4, Q9; R2 Q6, Q7, Q8, Q14; R3 Q7, Q15',
  ],
  subtopics: [
    {
      id: 'u4-st1',
      title: 'UCM Kinematics & Horizontal Curves (Friction & Conical)',
      canvasReferences: [
        '188540: AP_UCM_2026.pptx.pdf',
        '188540: WB 3.F Horizontal Circles',
        'AP Classroom: R1 Q2',
      ],
      keyFormulas: [
        String.raw`$a_c = \frac{v^2}{r} = \omega^2 r$`,
        String.raw`$v = \frac{2\pi r}{T}$`,
        String.raw`$v_{\max} = \sqrt{\mu_s g r}$`,
      ],
      selfStudyNote:
        'Centripetal force is NOT a new force on an FBD—it is the inward radial net force provided by static friction (flat curve), tension, or gravity.',
    },
    {
      id: 'u4-st2',
      title: 'Vertical Circles, Ferris Wheels & Pendulum Bottom Tension',
      canvasReferences: [
        '188540: UCM_class_problems_key.pdf',
        'AP Classroom: R1 Q4; R2 Q7; R3 Q7',
      ],
      keyFormulas: [
        String.raw`$\text{Bottom: } F_N - mg = m\frac{v^2}{r}$`,
        String.raw`$\text{Top: } mg \pm F_N = m\frac{v^2}{r}$`,
        String.raw`$\text{Pendulum bottom: } T - mg = m\frac{v^2}{L}$`,
      ],
      selfStudyNote: String.raw`At the bottom of a dip, Ferris wheel, or swing, net force points UP toward the center, so $F_N$ (or $T$) must exceed $mg$. At the top, gravity helps supply centripetal force so $F_N < mg$.`,
    },
    {
      id: 'u4-st3',
      title: 'Universal Gravitation, Binary Orbits & Gravitational $U_g$',
      canvasReferences: [
        '188540: AP_UCM_2026.pptx.pdf (Gravitation)',
        'AP Classroom: R1 Q9; R2 Q6, Q8, Q14; R3 Q15',
      ],
      keyFormulas: [
        String.raw`$F_g = \frac{Gm_1 m_2}{r^2}$`,
        String.raw`$g = \frac{GM}{r^2}$`,
        String.raw`$v_{\text{binary}} = \sqrt{\frac{GM}{2D}}$`,
        String.raw`$U_g = -\frac{Gm_1 m_2}{r}$`,
      ],
      selfStudyNote: String.raw`Watch the orbit radius! For two identical stars separated by $D$, each star's orbit radius is $r = D/2$ while their gravitational separation is $D$. Gravitational potential energy $U_g$ is negative and pairwise additive.`,
    },
  ],
  reviewCards: [
    {
      id: 'u4-rc1',
      subtopicId: 'u4-st1',
      title: 'Centripetal Acceleration & Direction of Net Force',
      intuition:
        'In uniform circular motion, speed is constant while velocity direction continuously turns inward. Acceleration and net force always point radially toward the center of the circle.',
      keyPoints: [
        String.raw`Even at constant speed, turning requires centripetal acceleration $a_c = \frac{v^2}{r} = \omega^2 r$ directed radially inward toward the circle's center.`,
        String.raw`Centripetal force ($F_c = m a_c$) is NOT a separate force to draw on an FBD—it is the net inward sum of real forces like static friction, tension, or gravity.`,
        String.raw`Doubling speed $v$ at fixed radius quadruples $a_c$ ($4\times$), while doubling angular speed $\omega$ at fixed radius also quadruples $a_c$.`,
      ],
      whenToUse:
        'Use this whenever an object travels in a circle at constant speed (turntable, orbit, centrifuge) and you need acceleration direction or force scaling.',
      examTrap:
        'Never draw "centripetal force" or "centrifugal force" as an extra arrow on a free-body diagram—identify the real physical force pointing inward.',
      featuredEquation: String.raw`$$a_c = \frac{v^2}{r} = \omega^2 r$$`,
      symbols: [
        {
          symbol: String.raw`$\omega$`,
          meaning: 'Angular speed',
          unit: 'rad/s',
        },
        {
          symbol: String.raw`$a_c$`,
          meaning: 'Centripetal acceleration (radially inward)',
          unit: 'm/s^2',
        },
      ],
      lab: {
        mode: 'function-explorer',
        title: 'Centripetal Acceleration vs. Speed',
        preset: 'quadratic-fit',
        xLabel: 'v',
        xUnit: 'm/s',
        yLabel: 'a_c',
        yUnit: 'm/s^2',
        defaults: {
          paramA: 0.5,
          operatingX: 4,
          xMin: 0,
          xMax: 10,
        },
      },
      quickCheck: {
        prompt: String.raw`A coin sits on a counterclockwise turntable spinning at constant $\omega$. Which way does static friction point?`,
        answer: 'Directly toward the center of the turntable.',
        explanation: String.raw`With constant $\omega$, tangential acceleration is zero, so static friction supplies only the inward centripetal force.`,
      },
    },
    {
      id: 'u4-rc2',
      subtopicId: 'u4-st1',
      title: 'Flat Curve Maximum Safe Speed',
      intuition: String.raw`On a flat road, static friction toward the turn's center provides $mv^2/r$. Mass cancels, leaving maximum safe speed proportional to $\sqrt{\mu_s g r}$.`,
      keyPoints: [
        String.raw`On a flat curve, static friction $f_s \le \mu_s mg$ provides the inward centripetal force $\frac{mv^2}{r}$ so the tires don't skid outward.`,
        String.raw`Setting $\mu_s mg = \frac{mv_{\max}^2}{r}$ cancels mass $m$, giving $v_{\max} = \sqrt{\mu_s g r}$—heavy trucks and light cars share the same max curve speed.`,
        String.raw`Static (not kinetic) friction keeps tires rolling without slipping; once a car skids, $\mu_k < \mu_s$ takes over and traction drops.`,
      ],
      whenToUse:
        'Use this when a car, bike, or coin rounds a flat unbanked turn without slipping and you need maximum safe speed or required $\mu_s$.',
      examTrap:
        'Don\'t use $\mu_k$ for a car turning without skidding, and don\'t think heavier cars can take a flat turn faster—mass cancels out of $v_{\max} = \sqrt{\mu_s g r}$.',
      featuredEquation: String.raw`$$v_{\max} = \sqrt{\mu_s g r}$$`,
      symbols: [
        {
          symbol: String.raw`$\mu_s$`,
          meaning: 'Tire-road static friction coefficient',
          unit: 'dimensionless',
        },
      ],
      lab: {
        mode: 'function-explorer',
        title: 'Max Curve Speed vs. Radius',
        preset: 'rotational',
        xLabel: 'r',
        xUnit: 'm',
        yLabel: 'v_max',
        yUnit: 'm/s',
        defaults: {
          paramA: 7.84,
          operatingX: 25,
          xMin: 5,
          xMax: 100,
        },
      },
      quickCheck: {
        prompt: String.raw`If a road gets wet ($\mu_s$ drops) and the turn radius doubles, what determines whether $v_{\max}$ increases or decreases?`,
        answer: 'Whether the product mu_s * r increases or decreases.',
        explanation: String.raw`Because $v_{\max} = \sqrt{\mu_s g r}$, $v_{\max}$ scales with $\sqrt{\mu_s r}$.`,
      },
    },
    {
      id: 'u4-rc3',
      subtopicId: 'u4-st2',
      title: 'Vertical Loops, Dips & Ferris Wheels',
      intuition: String.raw`At the bottom of a circular dip or Ferris wheel, normal force must support weight AND accelerate the rider upward toward the center, so $F_N = mg + mv^2/r > mg$.`,
      keyPoints: [
        String.raw`At the bottom of a loop, dip, or pendulum swing, the center is ABOVE you, so $\sum F_{\text{in}} = F_N - mg = \frac{mv^2}{r} \implies F_N = mg + \frac{mv^2}{r} > mg$.`,
        String.raw`At the top of a Ferris wheel or hill (center BELOW you), gravity points inward: $mg - F_N = \frac{mv^2}{r}$, so $F_N = mg - \frac{mv^2}{r} < mg$.`,
        String.raw`At the top of an upside-down roller-coaster loop, both $mg$ and $F_N$ point downward toward the center: $F_N + mg = \frac{mv^2}{r}$, with minimum speed $v_{\min} = \sqrt{gr}$ when $F_N = 0$.`,
      ],
      whenToUse:
        'Use this at the top or bottom of a Ferris wheel, roller-coaster loop, road dip, or swinging pendulum to find normal force or tension.',
      examTrap:
        'Don\'t swap the signs in $F_N - mg = mv^2/r$—always define "toward the center of the circle" as positive so the signs follow automatically.',
      featuredEquation: String.raw`$$F_{N,\text{bottom}} = mg + \frac{mv^2}{r}, \quad F_{N,\text{top}} = mg - \frac{mv^2}{r}$$`,
      symbols: [
        {
          symbol: String.raw`$F_N$`,
          meaning: 'Normal force from seat or track',
          unit: 'N',
        },
      ],
      lab: {
        mode: 'energy-momentum',
        title: 'Energy-to-Speed at Bottom of Loop',
        variant: 'energy-bars',
        defaults: {
          mass: 2,
          height: 5,
          speed: 0,
          springK: 0,
          compression: 0,
          wExt: 0,
        },
      },
      quickCheck: {
        prompt: String.raw`A pendulum sphere of mass $m$ is released from horizontal (length $L$). What is tension $T$ at the vertical bottom?`,
        answer: 'T = 3mg.',
        explanation: String.raw`From energy conservation, $\frac{1}{2}mv^2 = mgL \implies \frac{mv^2}{L} = 2mg$, so $T = mg + 2mg = 3mg$.`,
      },
    },
    {
      id: 'u4-rc4',
      subtopicId: 'u4-st3',
      title: 'Inverse-Square Gravity & Planetary g Ratios',
      intuition: String.raw`Surface gravity $g = GM/R^2$ scales linearly with planet mass $M$ and inversely with radius squared $R^2$. Above a moon of radius $R$, gravity never turns off—it weakens as $1/r^2$.`,
      keyPoints: [
        String.raw`Gravitational field strength $g = \frac{GM}{r^2}$ is independent of the test mass $m$ placed in it and follows the inverse-square law with center-to-center distance $r$.`,
        String.raw`For planet ratio problems, use proportional scaling: $g \propto \frac{M}{R^2}$, so doubling both $M$ and $R$ cuts surface gravity in half ($\frac{2}{2^2} = \frac{1}{2}$).`,
        String.raw`Altitude $h$ above a planet's surface is NOT $r$—always add the planet's radius so $r = R + h$.`,
      ],
      whenToUse:
        'Use this when comparing surface gravity across planets, finding gravitational force at altitude $h$, or analyzing $1/r^2$ field graphs.',
      examTrap:
        'Don\'t plug altitude $h$ directly into $g = GM/r^2$—always measure $r$ from the planet\'s center ($r = R + h$), and remember $g$ never drops to zero in orbit.',
      featuredEquation: String.raw`$$g = \frac{GM}{R^2}$$`,
      symbols: [
        {
          symbol: String.raw`$r$`,
          meaning: 'Center-to-center distance',
          unit: 'm',
        },
      ],
      lab: {
        mode: 'function-explorer',
        title: 'Inverse-Square Gravitational Field g(r)',
        preset: 'inverse-square',
        xLabel: 'r/R',
        xUnit: '',
        yLabel: 'g/g_0',
        yUnit: '',
        defaults: {
          paramA: 1,
          operatingX: 2,
          xMin: 1,
          xMax: 5,
        },
      },
      quickCheck: {
        prompt: String.raw`Planet Y has mass $2M$ and radius $2R$ compared to Planet X ($M, R$). Find $g_X / g_Y$.`,
        answer: '2',
        explanation: String.raw`$g_Y = G(2M)/(2R)^2 = \frac{1}{2}g_X$, so $g_X / g_Y = 2$.`,
      },
    },
    {
      id: 'u4-rc5',
      subtopicId: 'u4-st3',
      title: 'Binary Star Orbits Around Center of Mass',
      intuition: String.raw`Two equal stars of mass $M$ separated by $D$ orbit their midpoint at radius $r = D/2$. Equate gravitational force $GM^2/D^2$ to centripetal force $Mv^2/(D/2)$.`,
      keyPoints: [
        String.raw`In an equal-mass binary star system, both stars orbit their shared center of mass at the midpoint, giving each star an orbit radius $r = D/2$.`,
        String.raw`Newton's Law of Gravitation still uses the full center-to-center separation $D$ in the denominator: $F_g = \frac{GM^2}{D^2}$.`,
        String.raw`Setting $\frac{GM^2}{D^2} = \frac{Mv^2}{D/2}$ yields orbital speed $v = \sqrt{\frac{GM}{2D}}$—notice the factor of $2$ in the denominator.`,
      ],
      whenToUse:
        'Use this whenever two stars or planets of comparable mass orbit their common center of mass at separation $D$.',
      examTrap:
        'Don\'t use $D$ as the orbit radius in $Mv^2/r$ or $D/2$ in $GM^2/r^2$—gravitational force uses separation $D$, while circular motion uses orbit radius $D/2$.',
      featuredEquation: String.raw`$$\frac{GM^2}{D^2} = \frac{Mv^2}{D/2} \implies v = \sqrt{\frac{GM}{2D}}$$`,
      symbols: [
        {
          symbol: String.raw`$D$`,
          meaning: 'Center-to-center star separation',
          unit: 'm',
        },
      ],
      lab: {
        mode: 'function-explorer',
        title: 'Binary Orbital Force vs. Separation',
        preset: 'inverse-square',
        xLabel: 'D',
        xUnit: 'AU',
        yLabel: 'F_g',
        yUnit: 'rel',
        defaults: {
          paramA: 1,
          operatingX: 1,
          xMin: 0.5,
          xMax: 4,
        },
      },
      quickCheck: {
        prompt:
          'What is the circular orbit radius of each identical star if their center-to-center separation is D?',
        answer: 'D / 2',
        explanation:
          'Both stars orbit their shared center of mass at the midpoint between them.',
      },
    },
    {
      id: 'u4-rc6',
      subtopicId: 'u4-st3',
      title: 'Multi-Body Gravitational Potential Energy U_g',
      intuition: String.raw`System gravitational potential energy is the sum of $-Gm_i m_j / r_{ij}$ over every unique pair of masses. Remember the negative sign!`,
      keyPoints: [
        String.raw`Universal gravitational potential energy $U_g = -\frac{Gm_1 m_2}{r}$ is always negative (zero at $r \to \infty$), meaning bound systems have negative energy and require positive work to separate.`,
        String.raw`For a multi-body system, sum $U_g$ over every unique pair of masses—for $3$ masses there are $3$ pairs: $(1,2)$, $(1,3)$, and $(2,3)$.`,
        String.raw`As two masses move farther apart ($r$ increases), $-\frac{Gm_1 m_2}{r}$ becomes less negative, so $U_g$ INCREASES ($\Delta U_g > 0$).`,
      ],
      whenToUse:
        'Use this for multi-star or planet-satellite configurations where $r$ changes significantly (escape speed, elliptical orbits, or triangular mass arrangements).',
      examTrap:
        'Don\'t drop the minus sign in $U_g = -Gm_1 m_2/r$ or double-count pairs—a 3-mass triangle has 3 unique pairs, not 6, and increasing $r$ makes $U_g$ increase toward zero.',
      featuredEquation: String.raw`$$U_{g,\text{sys}} = -\left(\frac{Gm^2}{r} + \frac{2GMm}{r}\right)$$`,
      symbols: [
        {
          symbol: String.raw`$r$`,
          meaning: 'Equilateral triangle side length',
          unit: 'm',
        },
      ],
      lab: {
        mode: 'function-explorer',
        title: 'Pairwise |U_g| Scaling',
        preset: 'inverse-square',
        xLabel: 'r',
        xUnit: 'm',
        yLabel: '|U_g|',
        yUnit: 'J',
        defaults: {
          paramA: 10,
          operatingX: 2,
          xMin: 0.5,
          xMax: 5,
        },
      },
      quickCheck: {
        prompt: 'How many pairs contribute to U_g for 3 spheres in a triangle?',
        answer: '3 pairs.',
        explanation: 'The unique pairs are (1, 2), (1, 3), and (2, 3).',
      },
    },
  ],
  questions: [
    {
      id: 'u4-q1',
      subtopicId: 'u4-st1',
      type: 'multiple-choice',
      prompt:
        'A coin rests without slipping near the outer edge of a horizontal turntable rotating counterclockwise at constant angular speed. At the instant the coin is at the rightmost point of its circular path, what is the direction of the static friction force on the coin?',
      choices: [
        'Tangent to the circle, pointing straight up the page (north)',
        'Radially inward, pointing to the left toward the center',
        'Radially outward, pointing to the right away from the center',
        'Tangent to the circle, pointing straight down the page (south)',
      ],
      correctIndex: 1,
      distractorDiagnostics: {
        0: 'That is the direction of instantaneous velocity, not centripetal acceleration; angular speed is constant so tangential force is zero.',
        2: 'Centrifugal outward force is fictitious; static friction pulls inward to bend the velocity into a circle.',
        3: 'That opposes the direction of motion, which would slow the coin down rather than keep it in uniform circular motion.',
      },
      solutionSteps: [
        {
          label: '1. Givens',
          math: String.raw`$\text{Constant } \omega \implies a_t = 0, \quad \text{coin at rightmost point}$`,
        },
        {
          label: '2. Formula',
          math: String.raw`$\vec{F}_{\text{net}} = m\vec{a}_c \text{ (radially inward)}$`,
        },
        {
          label: '3. Substitution',
          math: String.raw`$\text{From rightmost point, radially inward is to the left (toward center)}$`,
        },
        {
          label: '4. Final Answer',
          math: String.raw`$\text{Radially inward, pointing left toward the center}$`,
        },
      ],
      canvasRef: 'AP Classroom: R1 Q2',
    },
    {
      id: 'u4-q2',
      subtopicId: 'u4-st1',
      type: 'numerical',
      prompt: String.raw`A car drives around a flat circular curve of radius $R = 45\text{ m}$ where the coefficient of static friction between tires and asphalt is $\mu_s = 0.60$. Using $g = 9.8\text{ m/s}^2$, what is the maximum safe speed of the car in $\text{m/s}$?`,
      lab: {
        mode: 'function-explorer',
        title: 'Flat Curve Speed vs. Radius',
        preset: 'rotational',
        xLabel: 'r',
        xUnit: 'm',
        yLabel: 'v_max',
        yUnit: 'm/s',
        defaults: {
          paramA: 5.88,
          operatingX: 45,
          xMin: 10,
          xMax: 100,
        },
      },
      correctValue: 16.3,
      unit: 'm/s',
      tolerancePercent: 3,
      numericalDiagnostics: {
        tooHigh:
          'Did you forget to take the square root of mu_s * g * R = 264.6, or omit mu_s = 0.60?',
        tooLow:
          'Check your product 0.60 * 9.8 * 45 = 264.6 before taking the square root.',
        signOrMagnitude:
          'Speed is positive and equals sqrt(mu_s * g * R).',
        defaultError: String.raw`Equate $\mu_s mg = m v_{\max}^2 / R \implies v_{\max} = \sqrt{0.60 \times 9.8 \times 45}$.`,
      },
      solutionSteps: [
        {
          label: '1. Givens',
          math: String.raw`$R = 45\text{ m}, \; \mu_s = 0.60, \; g = 9.8\text{ m/s}^2$`,
        },
        {
          label: '2. Formula',
          math: String.raw`$\mu_s mg = \frac{mv_{\max}^2}{R} \implies v_{\max} = \sqrt{\mu_s g R}$`,
        },
        {
          label: '3. Substitution',
          math: String.raw`$v_{\max} = \sqrt{0.60 \times 9.8 \times 45} = \sqrt{264.6}$`,
        },
        {
          label: '4. Final Answer',
          math: String.raw`$v_{\max} \approx 16.3\text{ m/s}$`,
        },
      ],
      canvasRef: '188540: WB 3.F Horizontal Circles',
    },
    {
      id: 'u4-q3',
      subtopicId: 'u4-st1',
      type: 'numerical',
      prompt: String.raw`A $0.50\text{ kg}$ puck slides on a frictionless horizontal table in a circle of radius $r = 0.80\text{ m}$ attached to a center pin by a string. If the puck completes one revolution every $T = 0.40\text{ s}$, what is the tension in the string in newtons?`,
      correctValue: 98.7,
      unit: 'N',
      tolerancePercent: 2,
      numericalDiagnostics: {
        tooHigh:
          'Check that you multiplied by m = 0.50 kg and used r = 0.80 m in v = 2*pi*r/T.',
        tooLow:
          'Did you forget to square v in F_T = m*v^2/r, or forget the 2*pi factor in v = 2*pi*r/T?',
        signOrMagnitude:
          'First find v = 2*pi*0.80/0.40 = 12.57 m/s, then F_T = 0.50 * v^2 / 0.80.',
        defaultError: String.raw`Compute $v = \frac{2\pi r}{T}$ and then $F_T = m\frac{v^2}{r}$.`,
      },
      solutionSteps: [
        {
          label: '1. Givens',
          math: String.raw`$m = 0.50\text{ kg}, \; r = 0.80\text{ m}, \; T = 0.40\text{ s}$`,
        },
        {
          label: '2. Formula',
          math: String.raw`$v = \frac{2\pi r}{T}, \quad F_T = m\frac{v^2}{r}$`,
        },
        {
          label: '3. Substitution',
          math: String.raw`$v = \frac{2\pi(0.80)}{0.40} = 4\pi \approx 12.57\text{ m/s} \implies F_T = 0.50\frac{(12.57)^2}{0.80}$`,
        },
        {
          label: '4. Final Answer',
          math: String.raw`$F_T \approx 98.7\text{ N}$`,
        },
      ],
      canvasRef: '188540: UCM_class_problems_key.pdf',
    },
    {
      id: 'u4-q4',
      subtopicId: 'u4-st2',
      type: 'multiple-choice',
      prompt: String.raw`A roller coaster car passes through the lowest point $P$ of a circular valley of radius $R$ at nonzero speed $v$. Which statement correctly compares the upward normal force $F_N$ on the car to its weight $mg$ at point $P$?`,
      choices: [
        String.raw`$F_N > mg$ because the net force must point upward toward the center of the circle.`,
        String.raw`$F_N = mg$ because the car is moving horizontally at the bottom.`,
        String.raw`$F_N < mg$ because centripetal force pulls the car downward into the track.`,
        String.raw`$F_N = 0$ because the car is momentarily in free fall.`,
      ],
      correctIndex: 0,
      distractorDiagnostics: {
        1: 'Even though velocity is horizontal, velocity is turning upward, so vertical acceleration is upward (+v^2/R).',
        2: 'Centripetal force is not an extra downward force; it is the net upward force F_N - mg.',
        3: 'Normal force only vanishes if the car loses contact at the top of a hill or loop.',
      },
      solutionSteps: [
        {
          label: '1. Givens',
          math: String.raw`$\text{Lowest point } P, \; v > 0, \; \text{center of curvature is above } P$`,
        },
        {
          label: '2. Formula',
          math: String.raw`$\sum F_y = F_N - mg = m\frac{v^2}{R}$`,
        },
        {
          label: '3. Substitution',
          math: String.raw`$F_N = mg + m\frac{v^2}{R}$`,
        },
        {
          label: '4. Final Answer',
          math: String.raw`$F_N > mg$`,
        },
      ],
      canvasRef: 'AP Classroom: R2 Q7',
    },
    {
      id: 'u4-q5',
      subtopicId: 'u4-st2',
      type: 'multiple-choice',
      prompt: String.raw`A passenger rides a Ferris wheel turning at constant speed $v$. Point A is the very top of the wheel and point D is the very bottom. How do the magnitudes of the net force $F_{\text{net}}$ and the seat's upward normal force $F_N$ compare at A and D?`,
      choices: [
        String.raw`$F_{\text{net},A} = F_{\text{net},D}$ and $F_{N,D} > F_{N,A}$`,
        String.raw`$F_{\text{net},D} > F_{\text{net},A}$ and $F_{N,D} > F_{N,A}$`,
        String.raw`$F_{\text{net},A} = F_{\text{net},D}$ and $F_{N,A} = F_{N,D}$`,
        String.raw`$F_{\text{net},A} > F_{\text{net},D}$ and $F_{N,A} > F_{N,D}$`,
      ],
      correctIndex: 0,
      distractorDiagnostics: {
        1: 'Because speed v and radius r are constant, net centripetal force mv^2/r has the same magnitude at both A and D.',
        2: 'While net force magnitude is the same, normal force must exceed mg at the bottom and be less than mg at the top.',
        3: 'At the top, gravity points toward the center and helps supply centripetal force, reducing F_N.',
      },
      solutionSteps: [
        {
          label: '1. Givens',
          math: String.raw`$\text{Constant } v \text{ and } r \implies a_c = \frac{v^2}{r}\text{ constant}$`,
        },
        {
          label: '2. Formula',
          math: String.raw`$F_{\text{net}} = m\frac{v^2}{r}, \quad F_{N,A} = mg - m\frac{v^2}{r}, \quad F_{N,D} = mg + m\frac{v^2}{r}$`,
        },
        {
          label: '3. Substitution',
          math: String.raw`$F_{\text{net},A} = F_{\text{net},D} = m\frac{v^2}{r}, \quad F_{N,D} > mg > F_{N,A}$`,
        },
        {
          label: '4. Final Answer',
          math: String.raw`$F_{\text{net},A} = F_{\text{net},D} \text{ and } F_{N,D} > F_{N,A}$`,
        },
      ],
      canvasRef: 'AP Classroom: R3 Q7',
    },
    {
      id: 'u4-q6',
      subtopicId: 'u4-st2',
      type: 'numerical',
      prompt: String.raw`A $0.50\text{ kg}$ sphere on a light string of length $L$ is released from rest when the string is horizontal. Using $g = 9.8\text{ m/s}^2$, what is the tension in the string in newtons when the sphere passes through the lowest point Q?`,
      correctValue: 14.7,
      unit: 'N',
      tolerancePercent: 3,
      numericalDiagnostics: {
        tooHigh:
          'Check that you used m = 0.50 kg and T = 3mg = 3 * 0.50 * 9.8.',
        tooLow:
          'Did you report mg = 4.9 N or 2mg = 9.8 N? At the bottom, tension must support weight mg AND provide mv^2/L = 2mg.',
        signOrMagnitude:
          'Combine energy conservation (mv^2/L = 2mg) with T - mg = mv^2/L.',
        defaultError: String.raw`Use $\frac{1}{2}mv^2 = mgL \implies \frac{mv^2}{L} = 2mg$, then $T = mg + 2mg = 3mg$.`,
      },
      solutionSteps: [
        {
          label: '1. Givens',
          math: String.raw`$m = 0.50\text{ kg}, \; h_i = L, \; v_i = 0, \; g = 9.8\text{ m/s}^2$`,
        },
        {
          label: '2. Formula',
          math: String.raw`$mgL = \frac{1}{2}mv^2 \implies \frac{mv^2}{L} = 2mg; \quad T - mg = \frac{mv^2}{L}$`,
        },
        {
          label: '3. Substitution',
          math: String.raw`$T = mg + 2mg = 3mg = 3(0.50)(9.8)$`,
        },
        {
          label: '4. Final Answer',
          math: String.raw`$T = 14.7\text{ N}$`,
        },
      ],
      canvasRef: 'AP Classroom: R1 Q4',
    },
    {
      id: 'u4-q7',
      subtopicId: 'u4-st3',
      type: 'multiple-choice',
      prompt: String.raw`Planet X has mass $M$ and radius $R$, while Planet Y has mass $2M$ and radius $2R$. An identical rock is dropped near the surface of each planet. What is the ratio of their free-fall accelerations $a_X / a_Y$?`,
      lab: {
        mode: 'function-explorer',
        title: 'Planetary Surface Gravity Scaling',
        preset: 'inverse-square',
        xLabel: 'r/R',
        xUnit: '',
        yLabel: 'g/g_0',
        yUnit: '',
        defaults: {
          paramA: 1,
          operatingX: 2,
          xMin: 1,
          xMax: 5,
        },
      },
      choices: [
        String.raw`$1/2$`,
        String.raw`$1$`,
        String.raw`$2$`,
        String.raw`$4$`,
      ],
      correctIndex: 2,
      distractorDiagnostics: {
        0: 'You inverted the ratio (a_Y / a_X = 1/2). Planet X has stronger surface gravity because radius is squared in the denominator.',
        1: 'Mass doubles (x2) while radius squared quadruples (x4), so the factors do not cancel.',
        3: 'You forgot that Planet Y also has twice the mass (2M), not the same mass M.',
      },
      solutionSteps: [
        {
          label: '1. Givens',
          math: String.raw`$M_X = M, \; R_X = R; \quad M_Y = 2M, \; R_Y = 2R$`,
        },
        {
          label: '2. Formula',
          math: String.raw`$g = \frac{GM}{R^2}$`,
        },
        {
          label: '3. Substitution',
          math: String.raw`$a_Y = \frac{G(2M)}{(2R)^2} = \frac{2}{4}\frac{GM}{R^2} = \frac{1}{2}a_X \implies \frac{a_X}{a_Y} = 2$`,
        },
        {
          label: '4. Final Answer',
          math: String.raw`$\frac{a_X}{a_Y} = 2$`,
        },
      ],
      canvasRef: 'AP Classroom: R2 Q6',
    },
    {
      id: 'u4-q8',
      subtopicId: 'u4-st3',
      type: 'multiple-choice',
      prompt: String.raw`An astronaut on an airless moon of radius $R$ throws a ball straight upward so it reaches a maximum height of $3R$ above the moon's surface (distance $4R$ from the moon's center). Which statement correctly describes the forces on the ball as it rises?`,
      choices: [
        'Only the downward gravitational force acts, decreasing in magnitude as 1/r^2.',
        'An upward throwing force acts until the peak, while gravity stays constant at mg.',
        'Gravitational force decreases linearly to zero at the peak height 3R.',
        'Gravitational force stays constant at mg because the ball has not escaped to infinity.',
      ],
      correctIndex: 0,
      distractorDiagnostics: {
        1: 'Once the ball leaves the hand, the throwing force is gone; only gravity acts.',
        2: 'Gravity never drops to zero at finite distance; at r = 4R it is 1/16 of its surface value.',
        3: 'The constant-g approximation only holds for heights h << R, not h = 3R.',
      },
      solutionSteps: [
        {
          label: '1. Givens',
          math: String.raw`$\text{Airless moon, } r\text{ increases from } R \text{ to } 4R$`,
        },
        {
          label: '2. Formula',
          math: String.raw`$F_g(r) = \frac{GMm}{r^2}$`,
        },
        {
          label: '3. Substitution',
          math: String.raw`$\text{No contact forces after release; } F_g(4R) = \frac{1}{16}F_g(R) > 0$`,
        },
        {
          label: '4. Final Answer',
          math: String.raw`$\text{Only downward gravity acts, decreasing as } 1/r^2$`,
        },
      ],
      canvasRef: 'AP Classroom: R2 Q8',
    },
    {
      id: 'u4-q9',
      subtopicId: 'u4-st3',
      type: 'multiple-choice',
      prompt: String.raw`Three identical asteroids A, B, and C (each of mass $M$) lie along a straight line: B is at distance $d$ to the right of A, and C is at distance $2d$ to the right of B. Which asteroid experiences the greatest magnitude of net gravitational force?`,
      choices: [
        'Asteroid A, because both B and C pull it in the same direction (+x) with B close at distance d.',
        'Asteroid B, because it sits between A and C.',
        'Asteroid C, because it is farthest from A.',
        'All three experience the same magnitude of net gravitational force.',
      ],
      correctIndex: 0,
      distractorDiagnostics: {
        1: 'On B, the pulls from A and C point in opposite directions and partially cancel.',
        2: 'On C, both A (at 3d) and B (at 2d) pull left, which is weaker than A being pulled right by B (at d) and C (at 3d).',
        3: 'The spacing is asymmetric (d vs 2d), so the net forces on A, B, and C differ.',
      },
      solutionSteps: [
        {
          label: '1. Givens',
          math: String.raw`$r_{AB} = d, \; r_{BC} = 2d, \; r_{AC} = 3d$`,
        },
        {
          label: '2. Formula',
          math: String.raw`$F_{\text{net}} = \sum \frac{GM^2}{r^2}$`,
        },
        {
          label: '3. Substitution',
          math: String.raw`$F_A = \frac{GM^2}{d^2}\left(1 + \frac{1}{9}\right) = \frac{10}{9}\frac{GM^2}{d^2}, \quad F_B = \frac{GM^2}{d^2}\left(1 - \frac{1}{4}\right) = \frac{3}{4}\frac{GM^2}{d^2}, \quad F_C = \frac{GM^2}{d^2}\left(\frac{1}{4} + \frac{1}{9}\right) = \frac{13}{36}\frac{GM^2}{d^2}$`,
        },
        {
          label: '4. Final Answer',
          math: String.raw`$\text{Asteroid A experiences the greatest net force}$`,
        },
      ],
      canvasRef: 'AP Classroom: R1 Q9',
    },
    {
      id: 'u4-q10',
      subtopicId: 'u4-st3',
      type: 'multiple-choice',
      prompt: String.raw`Two identical stars, each of mass $M$, orbit their shared center of mass in a circle while remaining separated by a constant center-to-center distance $D$. What is the orbital speed $v$ of each star?`,
      choices: [
        String.raw`$\sqrt{\frac{GM}{D}}$`,
        String.raw`$\sqrt{\frac{GM}{2D}}$`,
        String.raw`$\sqrt{\frac{2GM}{D}}$`,
        String.raw`$\sqrt{\frac{GM}{4D}}$`,
      ],
      correctIndex: 1,
      distractorDiagnostics: {
        0: 'You used r = D as the orbit radius instead of r = D/2.',
        2: 'You multiplied by 2 instead of dividing by 2 when substituting r = D/2 into Mv^2/r.',
        3: 'The gravitational force uses D^2 (not (D/2)^2), and orbit radius is D/2.',
      },
      solutionSteps: [
        {
          label: '1. Givens',
          math: String.raw`$\text{Star mass } = M, \quad \text{separation } = D, \quad \text{orbit radius } r = \frac{D}{2}$`,
        },
        {
          label: '2. Formula',
          math: String.raw`$\frac{GM^2}{D^2} = \frac{Mv^2}{r}$`,
        },
        {
          label: '3. Substitution',
          math: String.raw`$\frac{GM^2}{D^2} = \frac{Mv^2}{D/2} = \frac{2Mv^2}{D} \implies v^2 = \frac{GM}{2D}$`,
        },
        {
          label: '4. Final Answer',
          math: String.raw`$v = \sqrt{\frac{GM}{2D}}$`,
        },
      ],
      canvasRef: 'AP Classroom: R3 Q15',
    },
    {
      id: 'u4-q11',
      subtopicId: 'u4-st3',
      type: 'multiple-choice',
      prompt: String.raw`Three spheres of masses $m$, $m$, and $M$ are placed at the vertices of an equilateral triangle of side length $r$. What is the total gravitational potential energy $U_g$ of the three-sphere system?`,
      choices: [
        String.raw`$-\frac{Gm^2}{r} - \frac{2GMm}{r}$`,
        String.raw`$\frac{Gm^2}{r} + \frac{2GMm}{r}$`,
        String.raw`$-\frac{Gm^2}{r} - \frac{GMm}{r}$`,
        String.raw`$-\frac{2Gm^2}{r} - \frac{GMm}{r}$`,
      ],
      correctIndex: 0,
      distractorDiagnostics: {
        1: 'Gravitational potential energy for bound masses is negative, not positive.',
        2: 'There are two (m, M) pairs in the triangle, not just one.',
        3: 'There is only one (m, m) pair and two (m, M) pairs among three vertices.',
      },
      solutionSteps: [
        {
          label: '1. Givens',
          math: String.raw`$\text{Pairs: } (m, m) \text{ at } r, \; (m, M) \text{ at } r, \; (m, M) \text{ at } r$`,
        },
        {
          label: '2. Formula',
          math: String.raw`$U_{g,\text{sys}} = \sum_{i < j} -\frac{Gm_i m_j}{r_{ij}}$`,
        },
        {
          label: '3. Substitution',
          math: String.raw`$U_{g,\text{sys}} = -\frac{Gm^2}{r} - \frac{GMm}{r} - \frac{GMm}{r}$`,
        },
        {
          label: '4. Final Answer',
          math: String.raw`$U_{g,\text{sys}} = -\frac{Gm^2}{r} - \frac{2GMm}{r}$`,
        },
      ],
      canvasRef: 'AP Classroom: R2 Q14',
    },
  ],
  redemptionQuestions: [
    {
      id: 'u4-rq1',
      subtopicId: 'u4-st1',
      type: 'multiple-choice',
      prompt: String.raw`A flat highway exit curve is rebuilt with $4\times$ the original radius ($R_{\text{new}} = 4R$), while rain reduces the tire-road static friction coefficient to half its dry value ($\mu_{\text{new}} = \mu_s / 2$). How does the new maximum safe speed $v_{\text{new}}$ compare to the original $v_{\max}$?`,
      choices: [
        String.raw`$v_{\text{new}} = \sqrt{2}\,v_{\max}$`,
        String.raw`$v_{\text{new}} = 2\,v_{\max}$`,
        String.raw`$v_{\text{new}} = v_{\max}$`,
        String.raw`$v_{\text{new}} = \frac{1}{\sqrt{2}}\,v_{\max}$`,
      ],
      correctIndex: 0,
      distractorDiagnostics: {
        1: 'You forgot to take the square root of the combined factor (1/2) * 4 = 2.',
        2: 'Because radius quadruples while mu_s halves, the product mu_s * R doubles.',
        3: 'The 4x increase in radius outweighs the 1/2 drop in friction, so v_max increases.',
      },
      solutionSteps: [
        {
          label: '1. Givens',
          math: String.raw`$\mu_{\text{new}} = \frac{1}{2}\mu_s, \quad R_{\text{new}} = 4R$`,
        },
        {
          label: '2. Formula',
          math: String.raw`$v_{\max} = \sqrt{\mu_s g R}$`,
        },
        {
          label: '3. Substitution',
          math: String.raw`$v_{\text{new}} = \sqrt{\left(\frac{1}{2}\mu_s\right) g (4R)} = \sqrt{2}\sqrt{\mu_s g R}$`,
        },
        {
          label: '4. Final Answer',
          math: String.raw`$v_{\text{new}} = \sqrt{2}\,v_{\max}$`,
        },
      ],
      canvasRef: '188540: WB 3.F Horizontal Circles',
    },
    {
      id: 'u4-rq2',
      subtopicId: 'u4-st2',
      type: 'numerical',
      prompt: String.raw`A roller coaster car travels around the inside of a vertical circular loop of radius $R = 10\text{ m}$. Using $g = 9.8\text{ m/s}^2$, what is the minimum speed in $\text{m/s}$ at the top of the loop so the car does not lose contact with the track?`,
      correctValue: 9.9,
      unit: 'm/s',
      tolerancePercent: 2,
      numericalDiagnostics: {
        tooHigh:
          'Did you forget to take the square root of g*R = 98?',
        tooLow:
          'Check sqrt(9.8 * 10) = sqrt(98) = 9.90 m/s.',
        signOrMagnitude:
          'Speed must be positive; at minimum contact speed, F_N = 0 and mg = mv^2/R.',
        defaultError: String.raw`Set $F_N = 0$ at the top so $mg = mv_{\min}^2/R \implies v_{\min} = \sqrt{gR}$.`,
      },
      solutionSteps: [
        {
          label: '1. Givens',
          math: String.raw`$R = 10\text{ m}, \; F_N = 0\text{ at minimum speed}, \; g = 9.8\text{ m/s}^2$`,
        },
        {
          label: '2. Formula',
          math: String.raw`$mg = \frac{mv_{\min}^2}{R} \implies v_{\min} = \sqrt{gR}$`,
        },
        {
          label: '3. Substitution',
          math: String.raw`$v_{\min} = \sqrt{9.8 \times 10} = \sqrt{98}$`,
        },
        {
          label: '4. Final Answer',
          math: String.raw`$v_{\min} \approx 9.9\text{ m/s}$`,
        },
      ],
      canvasRef: '188540: UCM_class_problems_key.pdf',
    },
    {
      id: 'u4-rq3',
      subtopicId: 'u4-st2',
      type: 'numerical',
      prompt: String.raw`A $60\text{ kg}$ rider passes through the bottom of a circular dip of radius $r = 20\text{ m}$ at a speed of $10\text{ m/s}$. Using $g = 9.8\text{ m/s}^2$, what normal force in newtons does the seat exert on the rider?`,
      correctValue: 888,
      unit: 'N',
      tolerancePercent: 2,
      numericalDiagnostics: {
        tooHigh:
          'Check v^2/r = 100/20 = 5.0 m/s^2, so F_N = 60(9.8 + 5.0).',
        tooLow:
          'Did you subtract v^2/r instead of adding it, or report only mg = 588 N? At the bottom of a dip, F_N > mg.',
        signOrMagnitude:
          'Net force at the bottom points upward, so F_N = mg + mv^2/r.',
        defaultError: String.raw`Use $F_N = m\left(g + \frac{v^2}{r}\right) = 60(9.8 + 5.0)$.`,
      },
      solutionSteps: [
        {
          label: '1. Givens',
          math: String.raw`$m = 60\text{ kg}, \; r = 20\text{ m}, \; v = 10\text{ m/s}, \; g = 9.8\text{ m/s}^2$`,
        },
        {
          label: '2. Formula',
          math: String.raw`$F_N - mg = \frac{mv^2}{r} \implies F_N = m\left(g + \frac{v^2}{r}\right)$`,
        },
        {
          label: '3. Substitution',
          math: String.raw`$F_N = 60\left(9.8 + \frac{10^2}{20}\right) = 60(9.8 + 5.0) = 60(14.8)$`,
        },
        {
          label: '4. Final Answer',
          math: String.raw`$F_N = 888\text{ N}$`,
        },
      ],
      canvasRef: 'AP Classroom: R2 Q7',
    },
    {
      id: 'u4-rq4',
      subtopicId: 'u4-st3',
      type: 'multiple-choice',
      prompt: String.raw`A planet of radius $R$ has surface gravitational field strength $g$. What is the gravitational field strength at an altitude of $2R$ above the planet's surface?`,
      choices: [
        String.raw`$g/4$`,
        String.raw`$g/9$`,
        String.raw`$g/3$`,
        String.raw`$g/2$`,
      ],
      correctIndex: 1,
      distractorDiagnostics: {
        0: 'Altitude 2R above the surface means center-to-center distance r = R + 2R = 3R, not 2R.',
        2: 'Gravity obeys an inverse-square law (1/r^2), not 1/r.',
        3: 'You used 1/r with r = 2R instead of 1/r^2 with r = 3R.',
      },
      solutionSteps: [
        {
          label: '1. Givens',
          math: String.raw`$\text{Altitude } h = 2R \implies r = R + 2R = 3R$`,
        },
        {
          label: '2. Formula',
          math: String.raw`$g(r) = \frac{GM}{r^2}$`,
        },
        {
          label: '3. Substitution',
          math: String.raw`$g(3R) = \frac{GM}{(3R)^2} = \frac{1}{9}\frac{GM}{R^2} = \frac{g}{9}$`,
        },
        {
          label: '4. Final Answer',
          math: String.raw`$g/9$`,
        },
      ],
      canvasRef: '188540: AP_UCM_2026.pptx.pdf',
    },
    {
      id: 'u4-rq5',
      subtopicId: 'u4-st3',
      type: 'multiple-choice',
      prompt: String.raw`Satellite 1 orbits a planet in a circular orbit of radius $R$ at speed $v_1$. Satellite 2 orbits the same planet in a circular orbit of radius $4R$. What is the orbital speed $v_2$ of Satellite 2?`,
      choices: [
        String.raw`$v_1 / 4$`,
        String.raw`$v_1 / 2$`,
        String.raw`$2 v_1$`,
        String.raw`$v_1 / 16$`,
      ],
      correctIndex: 1,
      distractorDiagnostics: {
        0: 'Orbital speed scales as 1/sqrt(r), not 1/r.',
        2: 'Larger orbit radius means weaker gravity and slower orbital speed, not faster.',
        3: 'Gravitational force drops by 16x, but v = sqrt(GM/r) drops by sqrt(4) = 2x.',
      },
      solutionSteps: [
        {
          label: '1. Givens',
          math: String.raw`$r_1 = R, \quad r_2 = 4R$`,
        },
        {
          label: '2. Formula',
          math: String.raw`$\frac{GMm}{r^2} = \frac{mv^2}{r} \implies v = \sqrt{\frac{GM}{r}}$`,
        },
        {
          label: '3. Substitution',
          math: String.raw`$v_2 = \sqrt{\frac{GM}{4R}} = \frac{1}{2}\sqrt{\frac{GM}{R}} = \frac{v_1}{2}$`,
        },
        {
          label: '4. Final Answer',
          math: String.raw`$v_2 = \frac{v_1}{2}$`,
        },
      ],
      canvasRef: '188540: AP_UCM_2026.pptx.pdf',
    },
  ],
}

export default unit4
