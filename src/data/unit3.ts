import type { UnitData } from '../types/curriculum'

export const unit3: UnitData = {
  id: 'unit-3',
  number: 3,
  title: 'Forces, Systems, Friction, Inclines & Structural Statics',
  subtitle:
    "Newton's Laws, center of mass, multi-block trains, friction, inclines, apparent weight, torque equilibrium & bridges",
  estimatedMinutes: 24,
  canvasSources: [
    '188540: Copy_of_Hodum_Forces_Notes.pdf & Copy_of_What_is_a_system.pptx.pdf',
    '188540: Lec-_Center_of_Mass.pdf & SC_FRQ_for_10_23.pdf',
    '188540: 2_block_frictionless_system_frq_key.pdf & 3_block_frictionless_system_FRQ_key.pdf',
    '188540: Friction.ppt, stopping_distance_key.pdf, inclined_planes_notes.pdf, sled_on_incline_FRQ_scoring_guide.pdf',
    '188540: Apparent_weight_intro_problem_key.pdf, vertical_position_vs_time_elevator_FRQ_key.pdf',
    '190678: Bridge Building Simulator & Bridge Report',
    'AP Classroom: R1 Q8, Q11, Q12, Q17, Q18; R2 Q1, Q2, Q3, Q9, Q11, Q13; R3 Q1, Q3, Q6, Q9, Q17',
  ],
  subtopics: [
    {
      id: 'u3-st1',
      title: "Newton's Laws, Systems, Center of Mass & Multi-Block Trains",
      canvasReferences: [
        '188540: Copy_of_What_is_a_system.pptx.pdf',
        '188540: Lec-_Center_of_Mass.pdf',
        'AP Classroom: R1 Q8, Q17; R2 Q1, Q2, Q13; R3 Q1, Q6, Q9',
      ],
      keyFormulas: [
        String.raw`$\vec{a}_{\text{sys}} = \frac{\sum \vec{F}_{\text{ext}}}{M_{\text{total}}}$`,
        String.raw`$x_{\text{com}} = \frac{\sum m_i x_i}{\sum m_i}$`,
        String.raw`$\vec{F}_{A\text{ on }B} = -\vec{F}_{B\text{ on }A}$`,
      ],
      selfStudyNote:
        'Find system acceleration first using total external force divided by total moving mass. A hanging mass M adds inertia M to the system, unlike a constant pulling force F0.',
    },
    {
      id: 'u3-st2',
      title: 'Friction, Stopping Distance & Inclined Planes',
      canvasReferences: [
        '188540: Friction.ppt',
        '188540: stopping_distance_key.pdf',
        '188540: inclined_planes_notes.pdf',
        'AP Classroom: R1 Q11, Q12, Q18; R2 Q9, Q11; R3 Q3, Q17',
      ],
      keyFormulas: [
        String.raw`$f_s \le \mu_s F_N, \quad f_k = \mu_k F_N$`,
        String.raw`$F_{g,\parallel} = mg\sin\theta, \quad F_{g,\perp} = mg\cos\theta$`,
        String.raw`$d_{\text{stop}} = \frac{v_0^2}{2\mu_k g}$`,
      ],
      selfStudyNote: String.raw`On an incline, align $+x$ along the ramp and $+y$ perpendicular. Pushing up a rough ramp at constant speed requires $F_{\text{app}} = mg\sin\theta + \mu_k mg\cos\theta$.`,
    },
    {
      id: 'u3-st3',
      title: 'Apparent Weight (Elevators) & Accelerating Reference Frames',
      canvasReferences: [
        '188540: Apparent_weight_intro_problem_key.pdf',
        '188540: vertical_position_vs_time_elevator_FRQ_key.pdf',
        '188540: crane_lifting_box_FRQ_key.pdf',
      ],
      keyFormulas: [
        String.raw`$F_N - mg = m a_y \implies F_N = m(g + a_y)$`,
      ],
      selfStudyNote: String.raw`A scale reads normal force $F_N$, not $mg$. $F_N > mg$ when accelerating upward (speeding up going up OR slowing down going down), and $F_N = 0$ in free fall.`,
    },
    {
      id: 'u3-st4',
      title: 'Structural Statics, Bridge Types/Stresses & Torque Equilibrium',
      canvasReferences: [
        '190678: Bridge Building Simulator',
        'AP Classroom: R2 Q3 (meterstick torque)',
      ],
      keyFormulas: [
        String.raw`$\sum \tau = 0, \quad \tau = r F_\perp$`,
        String.raw`$\text{Efficiency} = \frac{\text{Load Supported}}{\text{Bridge Weight}}$`,
      ],
      selfStudyNote:
        'Bridges resist tension, compression, shear, bending, and torsion; Tacoma Narrows collapsed due to wind-induced aeroelastic resonance. Static equilibrium requires both net force = 0 and net torque = 0.',
    },
  ],
  reviewCards: [
    {
      id: 'u3-rc1',
      subtopicId: 'u3-st1',
      title: 'System Method vs. Internal Forces (Pulley & Block Trains)',
      intuition: String.raw`Treat connected blocks as one system to find acceleration: internal tensions and contact forces cancel. Pulling with a constant force $F_0$ accelerates faster than hanging a weight $Mg = F_0$ because the hanging mass adds inertia $M$.`,
      keyPoints: [
        String.raw`Solve multi-body problems in two steps: first apply $a_{\text{sys}} = \sum F_{\text{ext}} / M_{\text{total}}$ to the whole system (where internal tensions cancel), then isolate a single block to find tension or normal force.`,
        String.raw`By Newton's 3rd Law, internal contact or cable forces between two blocks always have equal magnitude and opposite direction—regardless of which block is heavier.`,
        String.raw`Replacing a pulling force $F_0$ with a hanging weight $Mg = F_0$ decreases system acceleration because the hanging block adds mass $M$ to the denominator $M_{\text{total}}$.`,
      ],
      whenToUse:
        'Use this whenever two or more blocks are connected by ropes, pulleys, or push against each other on a track.',
      examTrap:
        String.raw`Don't assume the tension in a rope pulling a hanging block equals $Mg$—when the system accelerates downward, $T = M(g - a) < Mg$.`,
      featuredEquation: String.raw`$$a_{\text{sys}} = \frac{F_{\text{ext,net}}}{m_1 + m_2 + m_3}$$`,
      symbols: [
        {
          symbol: String.raw`$F_{\text{ext,net}}$`,
          meaning: 'Net external force on whole system',
          unit: 'N',
        },
        {
          symbol: String.raw`$m_1 + m_2 + m_3$`,
          meaning: 'Total moving system mass',
          unit: 'kg',
        },
      ],
      lab: {
        mode: 'fbd-statics',
        title: 'System Forces & Equilibrium Explorer',
        variant: 'pulley',
        defaults: {
          loadForce: 40,
          pulleyStrands: 2,
        },
      },
      quickCheck: {
        prompt:
          'In deep space, a 3M spacecraft pulls an M pod by cable. Which object feels the greater force?',
        answer: "Equal force on both (Newton's 3rd Law).",
        explanation: String.raw`The cable tension is an action-reaction pair with equal magnitude on both, while the pod accelerates $3\times$ faster because $a = F/m$.`,
      },
    },
    {
      id: 'u3-rc2',
      subtopicId: 'u3-st1',
      title: 'Center of Mass & String vs. Spring Carts',
      intuition:
        'With zero net external force, the system center of mass stays fixed or moves at constant velocity. Replacing a taut string with an unstretched spring delays force transfer until the spring stretches.',
      keyPoints: [
        String.raw`The center of mass $x_{\text{com}} = \frac{\sum m_i x_i}{\sum m_i}$ shifts closer to the heavier mass and obeys $\sum \vec{F}_{\text{ext}} = M_{\text{total}}\vec{a}_{\text{com}}$—internal forces cannot accelerate the COM.`,
        'If two skaters or carts push off each other from rest with no external friction, their center of mass stays completely stationary.',
        String.raw`An unstretched spring exerts zero force ($F_s = kx = 0$) at the instant of release, so a hanging mass initially falls with $a \approx g$ before tension builds.`,
      ],
      whenToUse:
        'Use this when asked for the balance point of a system, motion of two objects pushing apart, or how a spring changes initial acceleration compared to a string.',
      examTrap:
        'Don\'t treat an unstretched spring like a rigid taut string at $t = 0$—a string transmits tension instantaneously, whereas a spring must stretch first.',
      featuredEquation: String.raw`$$x_{\text{com}} = \frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}$$`,
      symbols: [
        {
          symbol: String.raw`$x_{\text{com}}$`,
          meaning: 'Center of mass position',
          unit: 'm',
        },
      ],
      lab: {
        mode: 'fbd-statics',
        title: 'Balanced Lever / COM Pivot',
        variant: 'lever',
        defaults: {
          effortArm: 3,
          resistanceArm: 1,
          loadForce: 30,
          effortForce: 10,
        },
      },
      quickCheck: {
        prompt:
          'Carts X and Y are linked by a spring instead of a taut string when hanging mass Z drops. How does Z’s initial acceleration compare?',
        answer: 'Greater initially (closer to g) before the spring stretches.',
        explanation: String.raw`At $t = 0$, an unstretched spring exerts zero force on Cart X and zero opposing tension on Z.`,
      },
    },
    {
      id: 'u3-rc3',
      subtopicId: 'u3-st2',
      title: 'Inclined Plane Components & Friction',
      intuition: String.raw`Rotate axes to align with the ramp: gravity splits into $mg\sin\theta$ downslope and $mg\cos\theta$ into the ramp. Decreasing $\theta$ reduces downslope acceleration $g\sin\theta$ and increases slide time.`,
      keyPoints: [
        String.raw`Always tilt axes along and perpendicular to the incline: $F_{g,\parallel} = mg\sin\theta$ pulls down the ramp, while $F_{g,\perp} = mg\cos\theta$ presses into it.`,
        String.raw`When there are no extra vertical pushes, normal force equals $F_N = mg\cos\theta$ (less than $mg$), so kinetic friction is $f_k = \mu_k mg\cos\theta$.`,
        String.raw`Static friction is an inequality ($f_s \le \mu_s F_N$) that matches the applied parallel load up to its breakaway maximum; once sliding starts, kinetic friction $f_k$ opposes motion.`,
      ],
      whenToUse:
        'Use this whenever an object sits, slides, or is pulled up or down a tilted ramp at angle $\theta$.',
      examTrap:
        String.raw`Never set $F_N = mg$ on an incline or swap $\sin\theta$ and $\cos\theta$—check the $\theta \to 0^\circ$ limit where $F_N \to mg\cos 0^\circ = mg$ and $F_{g,\parallel} \to 0$.`,
      featuredEquation: String.raw`$$F_{g,\parallel} = mg\sin\theta, \quad F_N = mg\cos\theta, \quad f_k = \mu_k F_N$$`,
      symbols: [
        {
          symbol: String.raw`$\theta$`,
          meaning: 'Ramp angle above horizontal',
          unit: 'deg',
        },
      ],
      lab: {
        mode: 'fbd-statics',
        title: 'Interactive Inclined Plane FBD',
        variant: 'incline',
        defaults: {
          mass: 5,
          theta: 30,
          mu: 0.25,
        },
      },
      quickCheck: {
        prompt: String.raw`If ramp angle $\theta$ decreases on a frictionless ramp of fixed length $d$, what happens to slide time $t$?`,
        answer: 'Slide time t increases.',
        explanation: String.raw`Because $a = g\sin\theta$ decreases, covering the same ramp length $d = \frac{1}{2}at^2$ takes longer.`,
      },
    },
    {
      id: 'u3-rc4',
      subtopicId: 'u3-st2',
      title: 'Stopping Distance & Rough-Surface Braking',
      intuition: String.raw`On a level rough surface, kinetic friction $\mu_k mg$ causes deceleration $a = -\mu_k g$, independent of mass. Stopping distance grows with $v_0^2$, while stopping time is $v_0 / (\mu_k g)$.`,
      keyPoints: [
        String.raw`On flat ground with only kinetic friction acting, $a = -f_k/m = -\mu_k g$, meaning mass cancels completely out of both deceleration and stopping distance.`,
        String.raw`Because $d_{\text{stop}} = \frac{v_0^2}{2\mu_k g}$, doubling initial speed quadruples stopping distance ($4\times$), whereas stopping time $t_{\text{stop}} = \frac{v_0}{\mu_k g}$ only doubles ($2\times$).`,
        String.raw`You can measure $\mu_k$ directly from a skid test by finding acceleration from $v_0$ and $d_{\text{stop}}$ and dividing by $g$.`,
      ],
      whenToUse:
        'Use this when a car, sled, or box skids to a stop on a flat rough surface and you need stopping distance, stopping time, or $\mu_k$.',
      examTrap:
        'Don\'t think a heavier box stops in a shorter or longer distance on flat ground—more mass gives more friction force, but also proportionally more inertia, so $m$ cancels.',
      featuredEquation: String.raw`$$d_{\text{stop}} = \frac{v_0^2}{2\mu_k g}, \quad t_{\text{stop}} = \frac{v_0}{\mu_k g}$$`,
      symbols: [
        {
          symbol: String.raw`$\mu_k$`,
          meaning: 'Coefficient of kinetic friction',
          unit: 'dimensionless',
        },
      ],
      lab: {
        mode: 'kinematics-motion',
        title: 'Friction Braking Kinematics',
        defaults: {
          x0: 0,
          v0: 12,
          a: -3.43,
          t: 3.5,
          tMax: 4,
        },
      },
      quickCheck: {
        prompt: String.raw`A $2\text{ kg}$ block sliding at $12\text{ m/s}$ stops with $\mu_k = 0.35$. Does doubling the mass change the stopping time?`,
        answer: 'No, stopping time is unchanged.',
        explanation: String.raw`Both friction force $\mu_k mg$ and inertia $m$ scale with mass, so $a = -\mu_k g$ is independent of $m$.`,
      },
    },
    {
      id: 'u3-rc5',
      subtopicId: 'u3-st3',
      title: 'Apparent Weight in Elevators',
      intuition: String.raw`Your apparent weight is the normal force $F_N$ from the floor. Accelerating upward adds $ma_y$ to $mg$; accelerating downward subtracts from $mg$.`,
      keyPoints: [
        String.raw`A bathroom scale measures the upward normal force $F_N$ (not gravity $mg$), so Newton's 2nd Law gives $F_N = m(g + a_y)$ when $+y$ is upward.`,
        String.raw`Apparent weight exceeds $mg$ ($F_N > mg$) whenever acceleration points upward—which happens both when speeding up going up AND when slowing down going down.`,
        String.raw`At constant velocity ($a_y = 0$), $F_N = mg$; in free fall ($a_y = -g$), the floor drops out and $F_N = 0$ (weightlessness).`,
      ],
      whenToUse:
        'Use this for elevator, crane, or rocket scale-reading problems where a person or payload accelerates vertically.',
      examTrap:
        'Don\'t tie $F_N > mg$ to moving upward—direction of velocity does not set $F_N$; an elevator moving downward and braking to a stop accelerates upward, so $F_N > mg$.',
      featuredEquation: String.raw`$$F_N = m(g + a_y)$$`,
      symbols: [
        {
          symbol: String.raw`$a_y$`,
          meaning: 'Vertical acceleration (+ upward)',
          unit: 'm/s^2',
        },
      ],
      lab: {
        mode: 'fbd-statics',
        title: 'Crane & Elevator Tension/Normal Explorer',
        variant: 'pulley',
        defaults: {
          loadForce: 50,
          pulleyStrands: 1,
        },
      },
      quickCheck: {
        prompt: String.raw`An elevator moves downward and slows to a stop. Is $F_N > mg$, $F_N = mg$, or $F_N < mg$?`,
        answer: 'F_N > mg.',
        explanation: String.raw`Slowing down while moving downward means velocity is negative and becoming less negative, so acceleration $a_y$ is upward ($+$).`,
      },
    },
    {
      id: 'u3-rc6',
      subtopicId: 'u3-st4',
      title: 'Bridges, Internal Stresses & Torque Equilibrium',
      intuition:
        'Beam, arch, truss, and suspension bridges distribute tension, compression, shear, bending, and torsion. For a balanced beam or meterstick, clockwise and counterclockwise torques must cancel.',
      keyPoints: [
        String.raw`Static equilibrium requires two simultaneous conditions: translational balance ($\sum \vec{F} = 0$) and rotational balance ($\sum \tau = 0$ about any chosen pivot).`,
        String.raw`Torque $\tau = r F_\perp = r F \sin\phi$ depends on both the lever arm $r$ from the pivot and the perpendicular force component—forces passing through the pivot create zero torque.`,
        String.raw`Truss bridges convert bending into axial tension and compression across triangular members; structural efficiency is $\text{Load Supported} / \text{Bridge Weight}$.`,
      ],
      whenToUse:
        'Use this for balanced beams, metersticks, seesaws, cranes, or bridge-member stress and efficiency questions.',
      examTrap:
        'Don\'t forget the direction of rotation (CCW vs. CW)—an upward force on the left side of a pivot creates a clockwise torque, just like a downward force on the right side.',
      featuredEquation: String.raw`$$\sum \tau = r_1 F_{1\perp} - r_2 F_{2\perp} = 0$$`,
      symbols: [
        {
          symbol: String.raw`$r$`,
          meaning: 'Lever arm from pivot',
          unit: 'm',
        },
        {
          symbol: String.raw`$F_\perp$`,
          meaning: 'Force perpendicular to lever arm',
          unit: 'N',
        },
      ],
      lab: {
        mode: 'fbd-statics',
        title: 'Truss & Torque Equilibrium Lab',
        variant: 'truss',
        defaults: {
          loadForce: 60,
          theta: 45,
        },
      },
      quickCheck: {
        prompt:
          'A downward force F sits 2 ticks left of a center pivot. Where does an upward force 2F balance it?',
        answer: '1 tick left of the pivot.',
        explanation:
          'A downward force on the left produces counterclockwise torque; an upward force on the same (left) side produces clockwise torque, so 2F(1) = F(2).',
      },
    },
  ],
  questions: [
    {
      id: 'u3-q1',
      subtopicId: 'u3-st1',
      type: 'numerical',
      prompt: String.raw`A $2.0\text{ kg}$ crate starts from rest on a horizontal frictionless floor while four horizontal forces act on it: $14\text{ N}$ east, $6.0\text{ N}$ west, $8.0\text{ N}$ north, and $2.0\text{ N}$ south. How many seconds does it take the crate to travel $40\text{ m}$ from rest?`,
      correctValue: 4.0,
      unit: 's',
      tolerancePercent: 2,
      numericalDiagnostics: {
        tooHigh:
          'Check that you found the vector net force along each axis (8 N east, 6 N north) and used the Pythagorean theorem before dividing by 2.0 kg.',
        tooLow:
          'Did you forget to take the square root in t = sqrt(2d/a) or forget the factor of 1/2 in Delta x = (1/2)at^2?',
        signOrMagnitude:
          'Add opposing forces on each axis first, then combine perpendicular components with sqrt(Fx^2 + Fy^2).',
        defaultError: String.raw`Compute $\sum F_x = 8\text{ N}$ and $\sum F_y = 6\text{ N}$, giving $F_{\text{net}} = 10\text{ N}$, $a = 5.0\text{ m/s}^2$, and $t = \sqrt{2(40)/5.0}$.`,
      },
      solutionSteps: [
        {
          label: '1. Givens',
          math: String.raw`$m = 2.0\text{ kg}, \; v_0 = 0, \; \Delta r = 40\text{ m}, \; F_x = 14 - 6 = 8\text{ N}, \; F_y = 8 - 2 = 6\text{ N}$`,
        },
        {
          label: '2. Formula',
          math: String.raw`$F_{\text{net}} = \sqrt{F_x^2 + F_y^2}, \quad a = \frac{F_{\text{net}}}{m}, \quad \Delta r = \frac{1}{2}at^2$`,
        },
        {
          label: '3. Substitution',
          math: String.raw`$F_{\text{net}} = \sqrt{8^2 + 6^2} = 10\text{ N} \implies a = \frac{10}{2.0} = 5.0\text{ m/s}^2 \implies 40 = \frac{1}{2}(5.0)t^2$`,
        },
        {
          label: '4. Final Answer',
          math: String.raw`$t = \sqrt{16} = 4.0\text{ s}$`,
        },
      ],
      canvasRef: 'AP Classroom: R1 Q8',
    },
    {
      id: 'u3-q2',
      subtopicId: 'u3-st1',
      type: 'multiple-choice',
      prompt: String.raw`Block A rests on a frictionless horizontal table and is attached to a massless string over a frictionless pulley. In Case 1, a hand pulls the vertical string downward with constant force $F_0$. In Case 2, a block of weight $Mg = F_0$ hangs from the string. How do the accelerations $a_1$ and $a_2$ of Block A compare?`,
      choices: [
        String.raw`$a_1 = a_2$ because the tension in both cases equals $F_0$.`,
        String.raw`$a_1 > a_2$ because in Case 2 the hanging mass $M$ adds inertia to the accelerating system.`,
        String.raw`$a_1 < a_2$ because gravity pulls harder on a real mass than a hand can.`,
        String.raw`$a_2 = 0$ because the hanging block's weight is balanced by normal force.`,
      ],
      correctIndex: 1,
      distractorDiagnostics: {
        0: String.raw`In Case 2, the hanging block accelerates downward, so tension $T = Mg - Ma_2 < F_0$.`,
        2: String.raw`Both cases have the same net external driving force $F_0$, but Case 2 must accelerate mass $m_A + M$.`,
        3: String.raw`The hanging block is not resting on a surface, so it has no normal force supporting it.`,
      },
      solutionSteps: [
        {
          label: '1. Givens',
          math: String.raw`$\text{Case 1: } F_{\text{ext}} = F_0,\; M_{\text{sys}} = m_A. \quad \text{Case 2: } F_{\text{ext}} = Mg = F_0,\; M_{\text{sys}} = m_A + M.$`,
        },
        {
          label: '2. Formula',
          math: String.raw`$a_{\text{sys}} = \frac{F_{\text{ext}}}{M_{\text{sys}}}$`,
        },
        {
          label: '3. Substitution',
          math: String.raw`$a_1 = \frac{F_0}{m_A}, \quad a_2 = \frac{F_0}{m_A + M}$`,
        },
        {
          label: '4. Final Answer',
          math: String.raw`$a_1 > a_2$ because the hanging block adds mass $M$ to the system.`,
        },
      ],
      canvasRef: 'AP Classroom: R1 Q17',
    },
    {
      id: 'u3-q3',
      subtopicId: 'u3-st1',
      type: 'multiple-choice',
      prompt: String.raw`Three blocks A, B, and C sit in contact on a frictionless horizontal floor in order A–B–C from left to right. A constant horizontal force $F$ pushes block A to the right. If extra mass is added to the middle block B while $F$ stays the same, how do the contact forces $F_{AB}$ (between A and B) and $F_{BC}$ (between B and C) change?`,
      choices: [
        String.raw`Both $F_{AB}$ and $F_{BC}$ increase.`,
        String.raw`$F_{AB}$ increases and $F_{BC}$ decreases.`,
        String.raw`$F_{AB}$ decreases and $F_{BC}$ increases.`,
        String.raw`Both $F_{AB}$ and $F_{BC}$ remain unchanged.`,
      ],
      correctIndex: 1,
      distractorDiagnostics: {
        0: String.raw`System acceleration $a = F/(m_A + m_B + m_C)$ decreases, so block C needs less net force ($F_{BC} = m_C a$).`,
        2: String.raw`Block A accelerates less, so less net force stays on A ($F - F_{AB} = m_A a$), meaning $F_{AB}$ must increase.`,
        3: String.raw`Adding mass to B changes system acceleration $a$, which alters the force needed to accelerate both A and C.`,
      },
      solutionSteps: [
        {
          label: '1. Givens',
          math: String.raw`$F_{\text{ext}} = F\text{ (constant)}, \quad m_B\text{ increases}$`,
        },
        {
          label: '2. Formula',
          math: String.raw`$a = \frac{F}{m_A + m_B + m_C}, \quad F_{BC} = m_C a, \quad F_{AB} = F - m_A a$`,
        },
        {
          label: '3. Substitution',
          math: String.raw`$\text{As } m_B \uparrow,\; a \downarrow \implies F_{BC} = m_C a \downarrow \text{ and } F_{AB} = F - m_A a \uparrow$`,
        },
        {
          label: '4. Final Answer',
          math: String.raw`$F_{AB}$ increases and $F_{BC}$ decreases.`,
        },
      ],
      canvasRef: 'AP Classroom: R3 Q6',
    },
    {
      id: 'u3-q4',
      subtopicId: 'u3-st1',
      type: 'multiple-choice',
      prompt: String.raw`In a 3-block modified Atwood machine, blocks of mass $m_3$ and $m_2$ sit on a frictionless horizontal table connected by a string, while $m_2$ is connected by a second string over a pulley to a hanging mass $m_1$. What is the tension $T_{23}$ in the string between $m_3$ and $m_2$?`,
      choices: [
        String.raw`$\frac{m_1 g}{m_1 + m_2 + m_3}$`,
        String.raw`$\frac{m_3 m_1 g}{m_1 + m_2 + m_3}$`,
        String.raw`$\frac{(m_2 + m_3) m_1 g}{m_1 + m_2 + m_3}$`,
        String.raw`$m_1 g$`,
      ],
      correctIndex: 1,
      distractorDiagnostics: {
        0: String.raw`That expression is the system acceleration $a$, not a force (units of $\text{m/s}^2$, not $\text{N}$).`,
        2: String.raw`$\frac{(m_2+m_3)m_1 g}{m_1+m_2+m_3}$ is the tension between $m_2$ and $m_1$, which pulls both $m_2$ and $m_3$.`,
        3: String.raw`$m_1 g$ is the weight of the hanging block, which exceeds both string tensions while the system accelerates.`,
      },
      solutionSteps: [
        {
          label: '1. Givens',
          math: String.raw`$\text{Trailing block } m_3, \text{ middle block } m_2, \text{ hanging block } m_1$`,
        },
        {
          label: '2. Formula',
          math: String.raw`$a_{\text{sys}} = \frac{m_1 g}{m_1 + m_2 + m_3}, \quad T_{23} = m_3 a_{\text{sys}}$`,
        },
        {
          label: '3. Substitution',
          math: String.raw`$T_{23} = m_3 \left(\frac{m_1 g}{m_1 + m_2 + m_3}\right)$`,
        },
        {
          label: '4. Final Answer',
          math: String.raw`$T_{23} = \frac{m_3 m_1 g}{m_1 + m_2 + m_3}$`,
        },
      ],
      canvasRef: 'AP Classroom: R2 Q13',
    },
    {
      id: 'u3-q5',
      subtopicId: 'u3-st1',
      type: 'multiple-choice',
      prompt: String.raw`Carts X and Y sit on a frictionless track, and Cart Y is attached by a taut string over a pulley to hanging block Z. In Trial 1, X and Y are connected by a taut inelastic string, and Z accelerates downward with $a_1(t)$. In Trial 2, the string between X and Y is replaced by a light unstretched spring, and Z accelerates with $a_2(t)$. Immediately after release ($t \approx 0$), how does $a_2$ compare to $a_1$?`,
      choices: [
        String.raw`$a_2(0) > a_1(0)$ because the unstretched spring exerts zero force on Cart X at $t = 0$.`,
        String.raw`$a_2(0) < a_1(0)$ because the spring absorbs energy immediately.`,
        String.raw`$a_2(0) = a_1(0)$ because the same total mass $m_X + m_Y + m_Z$ is present.`,
        String.raw`$a_2(0) = g$ because Cart Y also exerts zero force on Z.`,
      ],
      correctIndex: 0,
      distractorDiagnostics: {
        1: 'An unstretched spring at t = 0 stores no elastic energy and exerts no backward force on Y yet.',
        2: 'Until the spring stretches, Cart X is not accelerated, so only Y and Z accelerate together initially.',
        3: 'Cart Y is connected to Z by a taut string, so Y still pulls back on Z with nonzero tension.',
      },
      solutionSteps: [
        {
          label: '1. Givens',
          math: String.raw`$\text{At } t = 0, \text{ spring extension } \Delta x = 0 \implies F_{\text{spring}} = k\Delta x = 0$`,
        },
        {
          label: '2. Formula',
          math: String.raw`$a_1(0) = \frac{m_Z g}{m_X + m_Y + m_Z}, \quad a_2(0) = \frac{m_Z g}{m_Y + m_Z}$`,
        },
        {
          label: '3. Substitution',
          math: String.raw`$\text{Since } m_Y + m_Z < m_X + m_Y + m_Z, \quad \frac{m_Z g}{m_Y + m_Z} > \frac{m_Z g}{m_X + m_Y + m_Z}$`,
        },
        {
          label: '4. Final Answer',
          math: String.raw`$a_2(0) > a_1(0)$`,
        },
      ],
      canvasRef: 'AP Classroom: R3 Q9',
    },
    {
      id: 'u3-q6',
      subtopicId: 'u3-st2',
      type: 'numerical',
      prompt: String.raw`A $2.0\text{ kg}$ block slides across a horizontal rough floor with an initial speed of $12\text{ m/s}$. If the coefficient of kinetic friction is $\mu_k = 0.35$ (use $g = 9.8\text{ m/s}^2$), how many seconds does it take the block to come to rest?`,
      correctValue: 3.5,
      unit: 's',
      tolerancePercent: 3,
      numericalDiagnostics: {
        tooHigh:
          'Check that you used g = 9.8 m/s^2 and divided v0 by (mu_k * g), rather than multiplying by mass.',
        tooLow:
          'Did you compute stopping distance or forget to divide by mu_k = 0.35?',
        signOrMagnitude:
          'Time must be positive; deceleration magnitude is a = mu_k * g = 3.43 m/s^2.',
        defaultError: String.raw`Use $a = -\mu_k g = -3.43\text{ m/s}^2$ and $t = (0 - v_0)/a$.`,
      },
      solutionSteps: [
        {
          label: '1. Givens',
          math: String.raw`$m = 2.0\text{ kg}, \; v_0 = 12\text{ m/s}, \; v_f = 0, \; \mu_k = 0.35, \; g = 9.8\text{ m/s}^2$`,
        },
        {
          label: '2. Formula',
          math: String.raw`$f_k = \mu_k mg = m|a| \implies a = -\mu_k g, \quad v_f = v_0 + at$`,
        },
        {
          label: '3. Substitution',
          math: String.raw`$a = -(0.35)(9.8) = -3.43\text{ m/s}^2 \implies 0 = 12 - 3.43t$`,
        },
        {
          label: '4. Final Answer',
          math: String.raw`$t = \frac{12}{3.43} \approx 3.5\text{ s}$`,
        },
      ],
      canvasRef: 'AP Classroom: R1 Q18',
    },
    {
      id: 'u3-q7',
      subtopicId: 'u3-st2',
      type: 'multiple-choice',
      prompt: String.raw`A worker pushes a crate of mass $m$ up a rough inclined plane of angle $\theta$ at a constant speed $v$ by applying a force $F_{\text{app}}$ parallel to the ramp. Which expression equals the magnitude of $F_{\text{app}}$?`,
      lab: {
        mode: 'fbd-statics',
        title: 'Inclined Plane Force Balance',
        variant: 'incline',
        defaults: {
          mass: 5,
          theta: 30,
          mu: 0.25,
        },
      },
      choices: [
        String.raw`$mg\sin\theta - \mu_k mg\cos\theta$`,
        String.raw`$mg\sin\theta + \mu_k mg\cos\theta$`,
        String.raw`$mg\cos\theta + \mu_k mg\sin\theta$`,
        String.raw`$\mu_k mg\cos\theta$`,
      ],
      correctIndex: 1,
      distractorDiagnostics: {
        0: 'Since the crate moves UP the ramp, kinetic friction points DOWN the ramp in the same direction as the parallel gravity component.',
        2: 'You swapped sine and cosine: gravity parallel to the ramp is mg sin(theta) and normal force is mg cos(theta).',
        3: 'You omitted the downslope component of gravity mg sin(theta) that the worker must also overcome.',
      },
      solutionSteps: [
        {
          label: '1. Givens',
          math: String.raw`$\text{Constant speed } \implies a_\parallel = 0, \; \text{motion up-ramp } \implies f_k\text{ points down-ramp}$`,
        },
        {
          label: '2. Formula',
          math: String.raw`$\sum F_\parallel = F_{\text{app}} - mg\sin\theta - f_k = 0, \quad f_k = \mu_k F_N = \mu_k mg\cos\theta$`,
        },
        {
          label: '3. Substitution',
          math: String.raw`$F_{\text{app}} = mg\sin\theta + \mu_k mg\cos\theta$`,
        },
        {
          label: '4. Final Answer',
          math: String.raw`$F_{\text{app}} = mg\sin\theta + \mu_k mg\cos\theta$`,
        },
      ],
      canvasRef: 'AP Classroom: R1 Q11-12',
    },
    {
      id: 'u3-q8',
      subtopicId: 'u3-st2',
      type: 'numerical',
      prompt: String.raw`A block is launched up a rough $30^\circ$ incline with an initial speed of $20\text{ m/s}$ and slides to a complete stop in $2.0\text{ s}$. Using $g = 9.8\text{ m/s}^2$, find the coefficient of kinetic friction $\mu_k$ between the block and the ramp.`,
      lab: {
        mode: 'fbd-statics',
        title: 'Rough Incline Deceleration Lab',
        variant: 'incline',
        defaults: {
          mass: 4,
          theta: 30,
          mu: 0.6,
        },
      },
      correctValue: 0.6,
      unit: 'dimensionless',
      tolerancePercent: 5,
      numericalDiagnostics: {
        tooHigh:
          'Check that you subtracted g*sin(30 deg) = 4.9 m/s^2 from the deceleration 10 m/s^2 before dividing by g*cos(30 deg).',
        tooLow:
          'Make sure you divided by g*cos(30 deg) = 8.49 m/s^2, not by g = 9.8 m/s^2.',
        signOrMagnitude:
          'Both gravity downslope and kinetic friction oppose the upward slide, so they add together to produce a = 10 m/s^2.',
        defaultError: String.raw`Find $|a| = 20/2.0 = 10\text{ m/s}^2$, then solve $g\sin 30^\circ + \mu_k g\cos 30^\circ = 10$.`,
      },
      solutionSteps: [
        {
          label: '1. Givens',
          math: String.raw`$v_0 = 20\text{ m/s}, \; v_f = 0, \; t = 2.0\text{ s}, \; \theta = 30^\circ, \; g = 9.8\text{ m/s}^2$`,
        },
        {
          label: '2. Formula',
          math: String.raw`$|a| = \frac{v_0}{t}, \quad g\sin\theta + \mu_k g\cos\theta = |a|$`,
        },
        {
          label: '3. Substitution',
          math: String.raw`$|a| = \frac{20}{2.0} = 10\text{ m/s}^2 \implies 9.8(0.5) + \mu_k(9.8\cos 30^\circ) = 10 \implies 4.9 + 8.487\mu_k = 10$`,
        },
        {
          label: '4. Final Answer',
          math: String.raw`$\mu_k = \frac{5.1}{8.487} \approx 0.60$`,
        },
      ],
      canvasRef: 'AP Classroom: R3 Q17',
    },
    {
      id: 'u3-q9',
      subtopicId: 'u3-st3',
      type: 'numerical',
      prompt: String.raw`A $70\text{ kg}$ person stands on a bathroom scale inside an elevator that accelerates upward at $2.2\text{ m/s}^2$. Using $g = 9.8\text{ m/s}^2$, what apparent weight (normal force) does the scale read in newtons?`,
      correctValue: 840,
      unit: 'N',
      tolerancePercent: 2,
      numericalDiagnostics: {
        tooHigh:
          'Check your addition of g + a_y = 9.8 + 2.2 = 12.0 m/s^2 and multiplication by 70 kg.',
        tooLow:
          'You may have subtracted 2.2 instead of adding it, or reported mg = 686 N. Accelerating upward increases apparent weight.',
        signOrMagnitude:
          'Upward acceleration requires F_N > mg, so F_N = m(g + a_y).',
        defaultError: String.raw`Apply $F_N - mg = ma_y \implies F_N = 70(9.8 + 2.2)$.`,
      },
      solutionSteps: [
        {
          label: '1. Givens',
          math: String.raw`$m = 70\text{ kg}, \; a_y = +2.2\text{ m/s}^2, \; g = 9.8\text{ m/s}^2$`,
        },
        {
          label: '2. Formula',
          math: String.raw`$F_N - mg = ma_y \implies F_N = m(g + a_y)$`,
        },
        {
          label: '3. Substitution',
          math: String.raw`$F_N = 70(9.8 + 2.2) = 70(12.0)$`,
        },
        {
          label: '4. Final Answer',
          math: String.raw`$F_N = 840\text{ N}$`,
        },
      ],
      canvasRef: '188540: Apparent_weight_intro_problem_key.pdf',
    },
    {
      id: 'u3-q10',
      subtopicId: 'u3-st3',
      type: 'multiple-choice',
      prompt: String.raw`An elevator's vertical position $y(t)$ is recorded during a trip: in Interval I it curves upward (concave up), in Interval II it rises in a straight line, and in Interval III it rises while curving downward (concave down) to a stop. Rank the normal force $F_N$ on a passenger from greatest to least across Intervals I, II, and III.`,
      choices: [
        String.raw`$F_{N,\text{I}} > F_{N,\text{II}} > F_{N,\text{III}}$`,
        String.raw`$F_{N,\text{III}} > F_{N,\text{II}} > F_{N,\text{I}}$`,
        String.raw`$F_{N,\text{II}} > F_{N,\text{I}} = F_{N,\text{III}}$`,
        String.raw`$F_{N,\text{I}} = F_{N,\text{II}} = F_{N,\text{III}}$`,
      ],
      correctIndex: 0,
      distractorDiagnostics: {
        1: 'Concave down y(t) while moving up means slowing down, so acceleration is downward and F_N < mg.',
        2: 'A straight line on y(t) means constant velocity (a_y = 0), so F_N = mg in Interval II.',
        3: 'Apparent weight F_N equals mg only when vertical acceleration is zero.',
      },
      solutionSteps: [
        {
          label: '1. Givens',
          math: String.raw`$\text{I: concave up } (a_y > 0), \quad \text{II: linear } (a_y = 0), \quad \text{III: concave down } (a_y < 0)$`,
        },
        {
          label: '2. Formula',
          math: String.raw`$F_N = m(g + a_y)$`,
        },
        {
          label: '3. Substitution',
          math: String.raw`$F_{N,\text{I}} > mg, \quad F_{N,\text{II}} = mg, \quad F_{N,\text{III}} < mg$`,
        },
        {
          label: '4. Final Answer',
          math: String.raw`$F_{N,\text{I}} > F_{N,\text{II}} > F_{N,\text{III}}$`,
        },
      ],
      canvasRef: '188540: vertical_position_vs_time_elevator_FRQ_key.pdf',
    },
    {
      id: 'u3-q11',
      subtopicId: 'u3-st4',
      type: 'multiple-choice',
      prompt: String.raw`A uniform meterstick is pivoted at its center ($50\text{ cm}$ mark) and marked in equal ticks. A downward force $F$ is applied 2 ticks to the left of the pivot. Where must an upward force of magnitude $2F$ be applied so the meterstick remains in rotational equilibrium?`,
      lab: {
        mode: 'fbd-statics',
        title: 'Meterstick Torque Balance Lab',
        variant: 'lever',
        defaults: {
          effortArm: 1,
          resistanceArm: 2,
          loadForce: 20,
          effortForce: 40,
        },
      },
      choices: [
        '1 tick to the left of the pivot',
        '1 tick to the right of the pivot',
        '2 ticks to the right of the pivot',
        '4 ticks to the left of the pivot',
      ],
      correctIndex: 0,
      distractorDiagnostics: {
        1: 'An upward force on the right side creates a counterclockwise torque, adding to the left downward force instead of canceling it.',
        2: 'Both the direction (wrong side) and lever arm (2 ticks gives 4F*tick) are incorrect.',
        3: '4 ticks left gives a torque magnitude of 8F*tick, four times too large.',
      },
      solutionSteps: [
        {
          label: '1. Givens',
          math: String.raw`$\tau_{\text{down, left}} = +2F\cdot d\text{ (CCW)}, \quad F_{\text{up}} = 2F$`,
        },
        {
          label: '2. Formula',
          math: String.raw`$\sum \tau = \tau_{\text{CCW}} - \tau_{\text{CW}} = 0$`,
        },
        {
          label: '3. Substitution',
          math: String.raw`$F(2\text{ ticks}) - (2F)(r) = 0 \implies r = 1\text{ tick left of pivot (upward force on left gives CW torque)}$`,
        },
        {
          label: '4. Final Answer',
          math: String.raw`$1\text{ tick to the left of the pivot}$`,
        },
      ],
      canvasRef: 'AP Classroom: R2 Q3',
    },
    {
      id: 'u3-q12',
      subtopicId: 'u3-st4',
      type: 'multiple-choice',
      prompt:
        'In structural bridge engineering, which statement accurately pairs the five internal stresses with the 1940 Tacoma Narrows Bridge collapse?',
      choices: [
        'Bridges experience tension, compression, shear, bending, and torsion; Tacoma Narrows failed due to wind-induced aeroelastic torsion/resonance.',
        'Bridges experience only tension and compression; Tacoma Narrows failed because steel cables snapped from static overload.',
        'Bridges experience only bending and shear; Tacoma Narrows failed due to an earthquake.',
        'Bridges experience torsion only in arch designs; Tacoma Narrows failed because its concrete deck melted.',
      ],
      correctIndex: 0,
      distractorDiagnostics: {
        1: 'Real bridge members experience shear, bending, and torsion in addition to axial tension and compression; wind flutter caused the failure.',
        2: 'Static load did not exceed cable strength; steady wind excited torsional oscillations.',
        3: 'Torsion was the primary twisting mode observed in the suspension deck of Tacoma Narrows.',
      },
      solutionSteps: [
        {
          label: '1. Givens',
          math: String.raw`$\text{5 structural stresses: tension, compression, shear, bending, torsion}$`,
        },
        {
          label: '2. Formula',
          math: String.raw`$\text{Resonance occurs when wind vortex shedding matches natural torsional frequency}$`,
        },
        {
          label: '3. Substitution',
          math: String.raw`$\text{Tacoma Narrows deck twisted violently under steady wind (aeroelastic flutter)}$`,
        },
        {
          label: '4. Final Answer',
          math: String.raw`$\text{Five stresses + wind-induced aeroelastic resonance}$`,
        },
      ],
      canvasRef: '190678: Bridge Building Simulator',
    },
  ],
  redemptionQuestions: [
    {
      id: 'u3-rq1',
      subtopicId: 'u3-st1',
      type: 'multiple-choice',
      prompt: String.raw`In deep space far from all planets, a $3M$ spacecraft reels in a $M$ supply pod using a massless cable. How do the magnitudes of the cable force on each craft and their accelerations compare?`,
      choices: [
        String.raw`Equal force on both; the pod accelerates $3\times$ faster than the spacecraft.`,
        String.raw`The spacecraft exerts $3\times$ more force on the pod; both accelerate equally.`,
        String.raw`The pod pulls with $1/3$ the force; the spacecraft stays completely stationary.`,
        String.raw`Equal force on both; both have the same acceleration magnitude.`,
      ],
      correctIndex: 0,
      distractorDiagnostics: {
        1: "By Newton's 3rd Law, the cable exerts equal and opposite forces on both objects.",
        2: 'Force magnitudes are equal, and with no external forces, the spacecraft also accelerates toward the system COM.',
        3: 'Since a = F/m and F is the same, the smaller mass M must have 3x the acceleration of 3M.',
      },
      solutionSteps: [
        {
          label: '1. Givens',
          math: String.raw`$m_1 = 3M, \quad m_2 = M$`,
        },
        {
          label: '2. Formula',
          math: String.raw`$F_{1\text{ on }2} = F_{2\text{ on }1} = T, \quad a = \frac{T}{m}$`,
        },
        {
          label: '3. Substitution',
          math: String.raw`$a_{\text{pod}} = \frac{T}{M} = 3\left(\frac{T}{3M}\right) = 3a_{\text{craft}}$`,
        },
        {
          label: '4. Final Answer',
          math: String.raw`$\text{Equal force on both; } a_{\text{pod}} = 3a_{\text{craft}}$`,
        },
      ],
      canvasRef: 'AP Classroom: R2 Q1',
    },
    {
      id: 'u3-rq2',
      subtopicId: 'u3-st1',
      type: 'multiple-choice',
      prompt: String.raw`On a $6\times 6$ coordinate grid, three forces act on a particle at the origin: $\vec{F}_1 = (+3, +1)\text{ N}$, $\vec{F}_2 = (-1, +2)\text{ N}$, and $\vec{F}_3 = (-2, -5)\text{ N}$. In what direction does the particle accelerate?`,
      choices: [
        'Straight south (negative y-direction)',
        'Straight north (positive y-direction)',
        'Southeast (+x, -y)',
        'Northwest (-x, +y)',
      ],
      correctIndex: 0,
      distractorDiagnostics: {
        1: 'Sum the y-components carefully: +1 + 2 - 5 = -2 N, which points south, not north.',
        2: 'Sum the x-components: +3 - 1 - 2 = 0 N, so there is no eastward component.',
        3: 'The x-components cancel to zero and the net y-component is negative.',
      },
      solutionSteps: [
        {
          label: '1. Givens',
          math: String.raw`$\vec{F}_1 = (3, 1)\text{ N}, \; \vec{F}_2 = (-1, 2)\text{ N}, \; \vec{F}_3 = (-2, -5)\text{ N}$`,
        },
        {
          label: '2. Formula',
          math: String.raw`$\vec{F}_{\text{net}} = \sum \vec{F}_i, \quad \vec{a} \parallel \vec{F}_{\text{net}}$`,
        },
        {
          label: '3. Substitution',
          math: String.raw`$\sum F_x = 3 - 1 - 2 = 0\text{ N}, \quad \sum F_y = 1 + 2 - 5 = -2\text{ N}$`,
        },
        {
          label: '4. Final Answer',
          math: String.raw`$\text{Straight south } (-y\text{ direction})$`,
        },
      ],
      canvasRef: 'AP Classroom: R3 Q1',
    },
    {
      id: 'u3-rq3',
      subtopicId: 'u3-st2',
      type: 'multiple-choice',
      prompt: String.raw`A $10\text{ kg}$ crate rests on a horizontal floor with $\mu_s = 0.50$ and $\mu_k = 0.30$ (use $g = 9.8\text{ m/s}^2$). A horizontal push of $35\text{ N}$ is applied to the stationary crate. What is the magnitude of the friction force acting on the crate?`,
      choices: [
        String.raw`$29.4\text{ N}$ (kinetic friction)`,
        String.raw`$35\text{ N}$ (static friction)`,
        String.raw`$49\text{ N}$ (maximum static friction)`,
        String.raw`$0\text{ N}$`,
      ],
      correctIndex: 1,
      distractorDiagnostics: {
        0: 'The crate has not overcome maximum static friction (49 N), so it stays at rest and kinetic friction does not act.',
        2: '49 N is the maximum possible static friction; static friction only matches the applied 35 N push.',
        3: 'With a 35 N push on a rough floor, static friction must oppose the push to keep the crate stationary.',
      },
      solutionSteps: [
        {
          label: '1. Givens',
          math: String.raw`$m = 10\text{ kg}, \; \mu_s = 0.50, \; \mu_k = 0.30, \; F_{\text{push}} = 35\text{ N}$`,
        },
        {
          label: '2. Formula',
          math: String.raw`$f_{s,\max} = \mu_s mg, \quad \text{if } F_{\text{push}} \le f_{s,\max} \implies f_s = F_{\text{push}}$`,
        },
        {
          label: '3. Substitution',
          math: String.raw`$f_{s,\max} = 0.50(10)(9.8) = 49\text{ N} > 35\text{ N} \implies \text{crate stays at rest}$`,
        },
        {
          label: '4. Final Answer',
          math: String.raw`$f_s = 35\text{ N}$`,
        },
      ],
      canvasRef: 'AP Classroom: R3 Q3',
    },
    {
      id: 'u3-rq4',
      subtopicId: 'u3-st3',
      type: 'numerical',
      prompt: String.raw`A crane lowers a $500\text{ kg}$ steel beam while accelerating downward at $2.0\text{ m/s}^2$. Using $g = 9.8\text{ m/s}^2$, what is the tension in the crane cable in newtons?`,
      lab: {
        mode: 'fbd-statics',
        title: 'Crane Cable Tension Lab',
        variant: 'pulley',
        defaults: {
          loadForce: 500,
          pulleyStrands: 1,
        },
      },
      correctValue: 3900,
      unit: 'N',
      tolerancePercent: 3,
      numericalDiagnostics: {
        tooHigh:
          'You likely added 2.0 m/s^2 instead of subtracting it, or reported mg = 4900 N. Downward acceleration reduces tension below mg.',
        tooLow:
          'Check T = m(g - a) = 500(9.8 - 2.0) = 500 * 7.8.',
        signOrMagnitude:
          'Tension is upward and must be positive; downward acceleration means mg > T.',
        defaultError: String.raw`Use $T - mg = m(-a) \implies T = 500(9.8 - 2.0)$.`,
      },
      solutionSteps: [
        {
          label: '1. Givens',
          math: String.raw`$m = 500\text{ kg}, \; a_y = -2.0\text{ m/s}^2, \; g = 9.8\text{ m/s}^2$`,
        },
        {
          label: '2. Formula',
          math: String.raw`$T - mg = m a_y \implies T = m(g + a_y)$`,
        },
        {
          label: '3. Substitution',
          math: String.raw`$T = 500(9.8 - 2.0) = 500(7.8)$`,
        },
        {
          label: '4. Final Answer',
          math: String.raw`$T = 3900\text{ N}$`,
        },
      ],
      canvasRef: '188540: crane_lifting_box_FRQ_key.pdf',
    },
    {
      id: 'u3-rq5',
      subtopicId: 'u3-st4',
      type: 'numerical',
      prompt: String.raw`A model balsa-wood truss bridge weighs $0.45\text{ N}$ and supports a maximum load of $180\text{ N}$ before failure. Calculate the structural efficiency of the bridge (Load Supported / Bridge Weight).`,
      correctValue: 400,
      unit: 'dimensionless',
      tolerancePercent: 2,
      numericalDiagnostics: {
        tooHigh:
          'Check your division: 180 / 0.45 = 400.',
        tooLow:
          'Did you divide by 100 or multiply 180 by 0.45 instead of dividing?',
        signOrMagnitude:
          'Efficiency is a positive ratio greater than 1 for a bridge supporting more than its own weight.',
        defaultError: String.raw`Divide load supported ($180\text{ N}$) by bridge weight ($0.45\text{ N}$).`,
      },
      solutionSteps: [
        {
          label: '1. Givens',
          math: String.raw`$\text{Load} = 180\text{ N}, \quad \text{Weight} = 0.45\text{ N}$`,
        },
        {
          label: '2. Formula',
          math: String.raw`$\text{Efficiency} = \frac{\text{Load Supported}}{\text{Bridge Weight}}$`,
        },
        {
          label: '3. Substitution',
          math: String.raw`$\text{Efficiency} = \frac{180\text{ N}}{0.45\text{ N}}$`,
        },
        {
          label: '4. Final Answer',
          math: String.raw`$\text{Efficiency} = 400$`,
        },
      ],
      canvasRef: '190678: Bridge Building Simulator & Bridge Report',
    },
  ],
}

export default unit3
