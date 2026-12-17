import type { UnitData } from '../types/curriculum'

export const unit1: UnitData = {
  id: 'unit-1',
  number: 1,
  title: 'Motion, Graphs & Engineering Linearization',
  subtitle:
    '1D/3D kinematics, graph slopes & areas, free fall, data linearization, and Engineering Design documentation',
  estimatedMinutes: 22,
  canvasSources: [
    '188540: kinematics_notes.pdf',
    '188540: Copy_of_Key-_Stacks_of_Kinematic_Curves.pdf',
    '188540: Copy_of_Graph_Linearization_-_Jensen.doc.pdf',
    '188540: Free_Fall_intro_key.pdf',
    '188540: 1D_Motion_FRQ_Key.pdf',
    '190678: Distance_Displacement_Worksheet.docx',
    '190678: Worksheet_1_Position_vs_Time.docx',
    '190678: Worksheet_2_Velocity_vs_Time.docx',
    '190678: Worksheet_3_Acceleration_vs_Time.docx',
    '190678: 1D_Motion_Quiz_Answer_Key.docx',
    '190678: Gravity_Car_Challenge_Project.docx',
    '190678: 3D Puzzle Cube Project.docx & Isometric Sketch of Blocks',
    'AP Classroom: R1 Q5, Q16; R2 Q4, Q5, Q10, Q15; R3 Q5, Q10, Q13, Q14, Q16',
  ],
  subtopics: [
    {
      id: 'u1-st1',
      title: 'Distance, Displacement (1D/2D/3D) & Rolling Wheels',
      canvasReferences: [
        '190678: Distance_Displacement_Worksheet.docx',
        '190678: 1D_Motion_Quiz_Answer_Key.docx (Q7, Q9, Q10)',
        'AP Classroom: R3 Q14',
      ],
      keyFormulas: [
        String.raw`$\Delta \vec{r} = \vec{r}_f - \vec{r}_i$`,
        String.raw`$|\Delta \vec{r}| = \sqrt{\Delta x^2 + \Delta y^2 + \Delta z^2}$`,
        String.raw`$\Delta x_{\text{wheel}} = \pi d$ per revolution`,
        String.raw`$v_{\text{avg}} = \frac{\Delta x}{\Delta t}$ vs. $s_{\text{avg}} = \frac{d}{\Delta t}$`,
      ],
      selfStudyNote:
        'Distance is scalar path length; displacement is the straight-line vector from start to finish. Speed is the magnitude of velocity (so -2v has greater speed than +v).',
    },
    {
      id: 'u1-st2',
      title: 'Kinematic Graphs (x-t, v-t, a-t), Slope & Area',
      canvasReferences: [
        '188540: Copy_of_Key-_Stacks_of_Kinematic_Curves.pdf',
        '190678: Worksheet 1-3',
        'AP Classroom: R2 Q4, Q5, Q10; R3 Q5, Q10, Q13, Q16',
      ],
      keyFormulas: [
        String.raw`$v = \frac{\Delta x}{\Delta t}$ (slope of $x$-$t$)`,
        String.raw`$a = \frac{\Delta v}{\Delta t}$ (slope of $v$-$t$)`,
        String.raw`$\Delta x = \int v\,dt$ (area under $v$-$t$)`,
        String.raw`$\Delta v = \int a\,dt$ (area under $a$-$t$)`,
      ],
      selfStudyNote:
        'Distinguish secant slope (average velocity) from tangent slope (instantaneous velocity). An object slows down when v and a have opposite signs, regardless of whether a is negative.',
    },
    {
      id: 'u1-st3',
      title: 'Constant Acceleration, Free Fall & Two-Stage Vertical Motion',
      canvasReferences: [
        '188540: Which_equation_will_you_use_2026.docx_1_.pdf',
        '190678: Vertical Motion Worksheet.docx',
        'AP Classroom: R1 Q5; R2 Q15',
      ],
      keyFormulas: [
        String.raw`$v = v_0 + at$`,
        String.raw`$\Delta x = v_0 t + \frac{1}{2}at^2$`,
        String.raw`$v^2 = v_0^2 + 2a\Delta x$`,
        String.raw`$h_{\max} = \frac{1}{2}at_1^2 + \frac{(at_1)^2}{2g}$ (two-stage rocket)`,
      ],
      selfStudyNote:
        'At the peak of vertical free fall, v = 0 instantaneously, while a = -g = -9.8 m/s^2 remains downward. For a two-stage rocket, compute burnout height and burnout speed first.',
    },
    {
      id: 'u1-st4',
      title: 'Graph Linearization, Data Error & Engineering Isometric/Gravity Car',
      canvasReferences: [
        '188540: Copy_of_Graph_Linearization_-_Jensen.doc.pdf',
        '190678: Gravity_Car_Challenge_Project.docx',
        '190678: 3D Puzzle Cube Project.docx',
        'AP Classroom: R1 Q16',
      ],
      keyFormulas: [
        String.raw`$\Delta x = \frac{1}{2}a t^2 \implies \text{slope}(\Delta x \text{ vs } t^2) = \frac{1}{2}a$`,
        '6 Models: linear, inverse, quadratic, sqrt, inverse-square, constant',
      ],
      selfStudyNote:
        'To linearize a curved physics relationship, plot the transformed axes matching the theoretical equation so the slope directly yields the target physical constant. In Engineering, 30-degree isometric axes preserve true edge lengths across 27-block puzzle pieces.',
    },
  ],
  reviewCards: [
    {
      id: 'u1-rc1',
      subtopicId: 'u1-st1',
      title: '3D Displacement vs. Path Distance & Speed',
      intuition:
        'Distance adds every leg of a trip as a positive scalar; displacement connects only start to finish in 1D, 2D, or 3D. Speed is always the non-negative magnitude of velocity.',
      keyPoints: [
        String.raw`Path distance $d$ accumulates every meter traveled (never decreases), while displacement $\Delta \vec{r} = \vec{r}_f - \vec{r}_i$ depends only on start and finish coordinates.`,
        String.raw`In 3D, orthogonal components add via the Pythagorean theorem: $|\Delta \vec{r}| = \sqrt{\Delta x^2 + \Delta y^2 + \Delta z^2}$, regardless of intermediate waypoints.`,
        String.raw`Speed is the scalar magnitude $|v|$, so a velocity of $-2v$ is faster than $+v$—the negative sign indicates direction, not slowness.`,
      ],
      whenToUse:
        'Use this whenever a problem gives multi-leg routes, 3D coordinates, or asks you to rank speeds and average velocities.',
      examTrap:
        String.raw`Don't add intermediate waypoints into displacement or treat $-2v$ as slower than $+v$—displacement ignores the path taken, and speed ignores the minus sign.`,
      featuredEquation: String.raw`$$|\Delta \vec{r}| = \sqrt{\Delta x^2 + \Delta y^2 + \Delta z^2}$$`,
      symbols: [
        {
          symbol: String.raw`$\Delta x, \Delta y, \Delta z$`,
          meaning: 'Component changes along E, N, Up',
          unit: 'm',
        },
      ],
      lab: {
        mode: 'kinematics-motion',
        title: '1D Position & Velocity Explorer',
        defaults: {
          x0: 0,
          v0: 4,
          a: -2,
          t: 2,
          tMax: 6,
        },
      },
      quickCheck: {
        prompt: 'Objects 1, 2, 3 have velocities v, -v/3, and -2v. Order their speeds.',
        answer: 'S3 > S1 > S2',
        explanation: 'Speed is |v|, so |-2v| > |v| > |-v/3|.',
      },
    },
    {
      id: 'u1-rc2',
      subtopicId: 'u1-st2',
      title: 'Secant vs. Tangent Slope on x(t)',
      intuition:
        'A secant line between two points on x(t) gives average velocity; the tangent line at one instant gives instantaneous velocity. Flat segments mean v = 0 (at rest).',
      keyPoints: [
        String.raw`Average velocity $v_{\text{avg}} = \Delta x / \Delta t$ is the secant slope connecting two points on $x(t)$, whereas instantaneous velocity $v_{\text{inst}}$ is the tangent slope at a single instant.`,
        String.raw`An object speeds up when $v$ and $a$ share the same sign (slope getting steeper away from flat) and slows down when $v$ and $a$ have opposite signs (slope flattening toward horizontal).`,
        String.raw`A horizontal tangent on $x(t)$ marks a moment of rest ($v = 0$), which often signals a turnaround point if the slope changes sign across it.`,
      ],
      whenToUse:
        String.raw`Use this when given a position-time graph $x(t)$ and asked for velocity, direction of motion, or whether an object is speeding up or slowing down.`,
      examTrap:
        String.raw`Don't confuse negative acceleration with slowing down—an object moving in the negative direction ($v < 0$) with $a < 0$ is actually speeding up.`,
      featuredEquation: String.raw`$$v_{\text{avg}} = \frac{x_2 - x_1}{t_2 - t_1}, \quad v_{\text{inst}} = \left.\frac{dx}{dt}\right|_{t_0}$$`,
      symbols: [
        {
          symbol: String.raw`$v_{\text{inst}}$`,
          meaning: 'Tangent slope of x(t)',
          unit: 'm/s',
        },
      ],
      lab: {
        mode: 'kinematics-motion',
        title: 'Tangent Slope & Shaded Area Lab',
        defaults: {
          x0: 0,
          v0: 0,
          a: 2,
          t: 4,
          tMax: 8,
        },
      },
      quickCheck: {
        prompt: 'If x(t) curves upward with increasing slope, what is happening to velocity?',
        answer: 'Velocity is increasing (positive acceleration).',
        explanation: 'Steeper tangent slope at later times means larger v.',
      },
    },
    {
      id: 'u1-rc3',
      subtopicId: 'u1-st2',
      title: 'Area Under v(t) & a(t) Curves',
      intuition:
        'Area between v(t) and the time axis equals displacement (signed); area below the axis is negative. Similarly, area under a(t) equals change in velocity.',
      keyPoints: [
        String.raw`The signed area between $v(t)$ and the time axis gives net displacement $\Delta x$; area above the axis is positive displacement, and area below is negative.`,
        String.raw`To find total path distance from a $v(t)$ graph, take the absolute value of every area region and add them together.`,
        String.raw`The area under an $a(t)$ graph equals the change in velocity $\Delta v$, not the velocity itself—always add $v_0$ to find $v_f$.`,
      ],
      whenToUse:
        String.raw`Use this when given a $v(t)$ or $a(t)$ graph and asked for displacement, total distance traveled, turnaround time, or final velocity.`,
      examTrap:
        String.raw`Don't forget to add $v_0$ when integrating $a(t)$—area under $a(t)$ gives $\Delta v$, not $v_f$, and crossing the $t$-axis reverses direction on $v(t)$, not on $a(t)$.`,
      featuredEquation: String.raw`$$\Delta x = \text{Area}_{v\text{-}t}, \quad \Delta v = \text{Area}_{a\text{-}t}$$`,
      symbols: [
        {
          symbol: String.raw`$\Delta x$`,
          meaning: 'Net displacement',
          unit: 'm',
        },
        {
          symbol: String.raw`$\Delta v$`,
          meaning: 'Change in velocity',
          unit: 'm/s',
        },
      ],
      lab: {
        mode: 'kinematics-motion',
        title: 'v-t Area & Turnaround Lab',
        defaults: {
          x0: 0,
          v0: 6,
          a: -3,
          t: 4,
          tMax: 6,
        },
      },
      quickCheck: {
        prompt: 'When does an object reverse direction on a v(t) graph?',
        answer: 'When v(t) crosses zero (t-axis).',
        explanation: 'Sign of v flips from + to - (or - to +).',
      },
    },
    {
      id: 'u1-rc4',
      subtopicId: 'u1-st3',
      title: 'Kinematic Big-4 & Free Fall Symmetry',
      intuition:
        'Pick the equation that omits the unknown you neither have nor want. In free fall, acceleration is always -9.8 m/s^2 downward—even at the top where v = 0.',
      keyPoints: [
        String.raw`Every constant-acceleration problem involves 5 variables ($x_0, v_0, v, a, t$); list your 3 knowns and 1 target, then pick the Big-4 equation missing the unused variable.`,
        String.raw`In vertical free fall, gravity acts continuously downward ($a = -g = -9.8\text{ m/s}^2$) throughout the entire flight—including at the peak where $v_y = 0$.`,
        String.raw`Drop time scales with $\sqrt{h}$ since $h = \frac{1}{2}gt^2$, while impact speed scales with $\sqrt{h}$ since $v^2 = 2gh$ (doubling height gives $\sqrt{2}$ times the speed).`,
      ],
      whenToUse:
        'Use this when acceleration is constant (horizontal braking, ramps, or vertical free fall) and you need to link velocity, time, and displacement.',
      examTrap:
        String.raw`Never set $a = 0$ at the top of a throw—only velocity is instantaneously zero at the apex, while acceleration remains $-9.8\text{ m/s}^2$ downward.`,
      featuredEquation: String.raw`$$v^2 = v_0^2 + 2a\Delta y$$`,
      symbols: [
        {
          symbol: '$a$',
          meaning: 'Free-fall acceleration (-g)',
          unit: 'm/s^2',
        },
      ],
      lab: {
        mode: 'kinematics-motion',
        title: 'Vertical Free-Fall Simulator',
        defaults: {
          x0: 19.6,
          v0: 0,
          a: -9.8,
          t: 1.5,
          tMax: 2.5,
        },
      },
      quickCheck: {
        prompt: 'If a rock is dropped from 4x the height, does it fall for 4x as long?',
        answer: 'No, 2x as long.',
        explanation: 'Since y = 0.5*g*t^2, t scales as sqrt(y).',
      },
    },
    {
      id: 'u1-rc5',
      subtopicId: 'u1-st3',
      title: 'Two-Stage Vertical Launch (Model Rocket)',
      intuition:
        'Split powered ascent and coasting into two constant-acceleration intervals: the final velocity of Stage 1 (a*t) becomes the initial velocity of Stage 2 (under -g).',
      keyPoints: [
        String.raw`Use separate kinematic intervals whenever acceleration changes abruptly—one for powered ascent ($+a$) and a second for coasting ($-g$).`,
        String.raw`At engine burnout, the rocket does not stop; its Stage-1 final velocity $v_{\text{burn}} = at$ becomes the Stage-2 initial velocity $v_{0,2}$ as it coasts upward.`,
        String.raw`Total maximum height is the sum of both stages: $h_{\max} = h_{\text{burn}} + h_{\text{coast}} = \frac{1}{2}at^2 + \frac{(at)^2}{2g}$.`,
      ],
      whenToUse:
        'Use this whenever a rocket, elevator, or cart undergoes two distinct acceleration phases (e.g., thrust followed by free fall or coasting).',
      examTrap:
        String.raw`Don't treat the burnout height as the peak or plug a single acceleration into one equation across both stages—always hand off $v_{\text{burn}}$ from Stage 1 to Stage 2.`,
      featuredEquation: String.raw`$$h_{\max} = \frac{1}{2}at^2 + \frac{(at)^2}{2g}$$`,
      symbols: [
        {
          symbol: '$a$',
          meaning: 'Upward engine acceleration',
          unit: 'm/s^2',
        },
        {
          symbol: '$t$',
          meaning: 'Burn duration',
          unit: 's',
        },
      ],
      lab: {
        mode: 'kinematics-motion',
        title: 'Stage 1 Burnout Lab',
        defaults: {
          x0: 0,
          v0: 0,
          a: 12,
          t: 3,
          tMax: 5,
        },
      },
      quickCheck: {
        prompt: "What is the rocket's acceleration right after engine cutoff?",
        answer: '-g (downward)',
        explanation: 'Only gravity acts once thrust stops.',
      },
    },
    {
      id: 'u1-rc6',
      subtopicId: 'u1-st4',
      title: 'Graph Linearization & 6 Physics Models',
      intuition:
        'To verify a quadratic law like Delta x = (1/2)a t^2 experimentally, plot Delta x on the y-axis against t^2 on the x-axis. The best-fit slope equals (1/2)a.',
      keyPoints: [
        String.raw`Match your physics equation to $y = mx + b$: whatever multiplies the plotted independent variable becomes the slope $m$, and any additive offset is the intercept $b$.`,
        String.raw`For a quadratic law like $\Delta x = \frac{1}{2}at^2$, plotting $\Delta x$ vs. $t^2$ turns a parabola into a straight line whose slope equals $\frac{1}{2}a$ (so $a = 2m$).`,
        String.raw`Linearizing curved data lets a single straight-line fit extract physical constants and reveal systematic errors via a non-zero $y$-intercept.`,
      ],
      whenToUse:
        'Use this on experimental lab questions asking which axes to plot to produce a straight line or how to extract a constant from a best-fit slope.',
      examTrap:
        String.raw`Don't forget the leading factor when reading the slope—for $\Delta x$ vs. $t^2$, the slope is $\frac{1}{2}a$, not $a$, so you must multiply the slope by $2$.`,
      featuredEquation: String.raw`$$\Delta x = \left(\frac{1}{2}a\right) t^2 \implies m = \frac{1}{2}a$$`,
      symbols: [
        {
          symbol: '$m$',
          meaning: 'Linearized slope',
          unit: 'm/s^2',
        },
      ],
      lab: {
        mode: 'function-explorer',
        title: 'Quadratic vs. Linearized Fit',
        preset: 'quadratic-fit',
        xLabel: 't',
        xUnit: 's',
        yLabel: 'Δx',
        yUnit: 'm',
        defaults: {
          paramA: 2.5,
          operatingX: 2,
          xMin: 0,
          xMax: 4,
        },
      },
      quickCheck: {
        prompt: 'A Delta x vs t^2 graph for a ramp has slope 1.5 m/s^2. What is the acceleration?',
        answer: '3.0 m/s^2',
        explanation: 'Slope = (1/2)a, so a = 2 * 1.5 = 3.0 m/s^2.',
      },
    },
    {
      id: 'u1-rc7',
      subtopicId: 'u1-st4',
      title: 'Engineering Notebook, Isometric 3D & Gravity Car',
      intuition:
        'Engineering documentation pairs 30-degree isometric projections (showing 3 faces with dashed hidden lines) with video-derived x(t), v(t), a(t) tables to compare design performance.',
      keyPoints: [
        String.raw`Isometric sketches use axes $30^\circ$ above horizontal so all three perpendicular dimensions foreshorten equally, preserving true relative edge lengths.`,
        'Dashed hidden lines reveal interior edges blocked from view, while orthographic projections (top, front, right) align views to specify exact part geometry.',
        String.raw`A rolling wheel advances one circumference ($\pi d$) per revolution, linking angular turns $N_{\text{rev}}$ directly to linear travel $\Delta x_{\text{car}} = N_{\text{rev}}(\pi d)$.`,
      ],
      whenToUse:
        'Use this when interpreting 3D puzzle-cube isometric drawings, hidden lines, or wheel-revolution travel in gravity-car engineering problems.',
      examTrap:
        String.raw`Don't confuse radius $r$ with diameter $d$ in wheel circumference ($\pi d = 2\pi r$), and remember isometric drawings use parallel $30^\circ$ axes rather than vanishing-point perspective.`,
      featuredEquation: String.raw`$$\Delta x_{\text{car}} = N_{\text{rev}} (\pi d)$$`,
      symbols: [
        {
          symbol: '$d$',
          meaning: 'Wheel diameter',
          unit: 'm',
        },
      ],
      lab: {
        mode: 'function-explorer',
        title: 'Linear Model: Distance vs. Revolutions',
        preset: 'linear-fit',
        xLabel: 'N',
        xUnit: 'rev',
        yLabel: 'Δx',
        yUnit: 'm',
        defaults: {
          paramA: 0.25,
          paramB: 0,
          operatingX: 4,
          xMin: 0,
          xMax: 10,
        },
      },
      quickCheck: {
        prompt: 'Why does a 30-degree isometric grid show true lengths along all 3 axes?',
        answer: 'All three axes are foreshortened equally.',
        explanation:
          'Unlike perspective drawing, parallel edges stay parallel and unscaled relative to each other.',
      },
    },
  ],
  questions: [
    {
      id: 'u1-q1',
      subtopicId: 'u1-st1',
      type: 'numerical',
      prompt: String.raw`An inspection drone starts at $P_0 = (2, -3, 1)\text{ m}$, flies to $P_1 = (10, -3, 10)\text{ m}$, then to $P_2 = (10, 9, 10)\text{ m}$, and finishes at $P_3 = (8, 5, 25)\text{ m}$. What is the magnitude of the drone's net 3D displacement $|\Delta \vec{r}|$ from $P_0$ to $P_3$?`,
      correctValue: 26,
      unit: 'm',
      tolerancePercent: 2,
      numericalDiagnostics: {
        tooHigh:
          'Check that you computed net displacement from P0 directly to P3 rather than adding the scalar path lengths of every leg.',
        tooLow:
          'Make sure you included all three coordinate changes (dx, dy, and dz) and did not subtract coordinates in the wrong direction.',
        signOrMagnitude:
          'Displacement magnitude is always positive and depends only on the initial and final coordinates.',
        defaultError:
          'Compute dx = 8 - 2 = 6 m, dy = 5 - (-3) = 8 m, and dz = 25 - 1 = 24 m, then take sqrt(6^2 + 8^2 + 24^2).',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$P_0 = (2, -3, 1)\text{ m}, \quad P_3 = (8, 5, 25)\text{ m}$`,
        },
        {
          label: 'Formula',
          math: String.raw`$|\Delta \vec{r}| = \sqrt{(x_3 - x_0)^2 + (y_3 - y_0)^2 + (z_3 - z_0)^2}$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$\Delta x = 6\text{ m},\; \Delta y = 8\text{ m},\; \Delta z = 24\text{ m} \implies |\Delta \vec{r}| = \sqrt{6^2 + 8^2 + 24^2} = \sqrt{676}$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$|\Delta \vec{r}| = 26\text{ m}$`,
        },
      ],
      canvasRef: '190678 Distance_Displacement_Worksheet.docx',
    },
    {
      id: 'u1-q2',
      subtopicId: 'u1-st1',
      type: 'multiple-choice',
      prompt: String.raw`Three carts move along a straight track with velocities $v_1 = +v$, $v_2 = -\frac{v}{3}$, and $v_3 = -2v$, where $v > 0$. Which correctly orders their speeds $S_1, S_2, S_3$ from greatest to least?`,
      choices: [
        String.raw`$S_1 > S_2 > S_3$`,
        String.raw`$S_3 > S_1 > S_2$`,
        String.raw`$S_1 > S_3 > S_2$`,
        String.raw`$S_2 > S_1 > S_3$`,
      ],
      correctIndex: 1,
      distractorDiagnostics: {
        0: 'You ordered the signed velocities (+v > -v/3 > -2v) instead of speeds. Speed is the non-negative magnitude |v|.',
        2: 'A negative velocity like -2v still has magnitude 2v, which is larger than v.',
        3: 'Compare magnitudes: |-2v| = 2v, |v| = v, and |-v/3| = v/3.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$v_1 = +v,\quad v_2 = -\frac{v}{3},\quad v_3 = -2v\quad (v > 0)$`,
        },
        {
          label: 'Formula',
          math: String.raw`$\text{Speed } S = |\vec{v}|$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$S_1 = v,\quad S_2 = \frac{v}{3},\quad S_3 = 2v$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$S_3 > S_1 > S_2$`,
        },
      ],
      canvasRef: 'AP Classroom R3 Q14',
    },
    {
      id: 'u1-q3',
      subtopicId: 'u1-st2',
      type: 'multiple-choice',
      prompt: String.raw`A cart starts from rest at $x_0 = 0$ and moves with constant acceleration $a = 4.0\text{ m/s}^2$ so its position is $x(t) = 2.0t^2$. How does the cart's instantaneous velocity at $t = 4.0\text{ s}$ compare to its average velocity over the interval $t = 0$ to $t = 4.0\text{ s}$?`,
      lab: {
        mode: 'kinematics-motion',
        title: 'Secant vs. Tangent Slope Explorer',
        caption: 'Compare the tangent slope at t = 4 s with the average velocity from t = 0 to t = 4 s.',
        defaults: {
          x0: 0,
          v0: 0,
          a: 4,
          t: 4,
          tMax: 5,
        },
      },
      choices: [
        String.raw`Instantaneous velocity ($16\text{ m/s}$) is twice the average velocity ($8.0\text{ m/s}$).`,
        String.raw`Instantaneous velocity ($8.0\text{ m/s}$) equals the average velocity ($8.0\text{ m/s}$).`,
        String.raw`Instantaneous velocity ($32\text{ m/s}$) is four times the average velocity ($8.0\text{ m/s}$).`,
        String.raw`Average velocity ($16\text{ m/s}$) is twice the instantaneous velocity ($8.0\text{ m/s}$).`,
      ],
      correctIndex: 0,
      distractorDiagnostics: {
        1: 'For curved x(t) under constant acceleration from rest, the secant slope (average velocity) equals the tangent slope at the midpoint t = 2.0 s, not at the endpoint t = 4.0 s.',
        2: '32 m is the final position x(4), not the instantaneous velocity. Use v = v0 + at.',
        3: 'You reversed average and instantaneous velocity. On an upward-curving parabola, the tangent at the end is steeper than the secant from t = 0.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$x_0 = 0,\; v_0 = 0,\; a = 4.0\text{ m/s}^2,\; t_1 = 0,\; t_2 = 4.0\text{ s}$`,
        },
        {
          label: 'Formula',
          math: String.raw`$v_{\text{avg}} = \frac{x(t_2) - x(t_1)}{t_2 - t_1}, \quad v_{\text{inst}}(t) = v_0 + at$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$x(4) = \frac{1}{2}(4.0)(4.0)^2 = 32\text{ m} \implies v_{\text{avg}} = \frac{32}{4.0} = 8.0\text{ m/s}; \quad v_{\text{inst}}(4) = 0 + 4.0(4.0) = 16\text{ m/s}$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$v_{\text{inst}}(4.0\text{ s}) = 16\text{ m/s} = 2\,v_{\text{avg}}$`,
        },
      ],
      canvasRef: '190678 1D_Motion_Quiz_Answer_Key Q8',
    },
    {
      id: 'u1-q4',
      subtopicId: 'u1-st2',
      type: 'numerical',
      prompt: String.raw`An object's velocity-time graph $v(t)$ starts at $+6.0\text{ m/s}$ at $t = 0\text{ s}$, decreases linearly to $0\text{ m/s}$ at $t = 4.0\text{ s}$, continues linearly to $-6.0\text{ m/s}$ at $t = 8.0\text{ s}$, and then remains constant at $-6.0\text{ m/s}$ from $t = 8.0\text{ s}$ to $t = 10.0\text{ s}$. What is the object's net displacement $\Delta x$ from $t = 0$ to $t = 10.0\text{ s}$?`,
      lab: {
        mode: 'kinematics-motion',
        title: 'Piecewise v(t) Area Lab',
        caption: 'Observe how signed areas above and below the time axis combine for net displacement.',
        defaults: {
          x0: 0,
          v0: 6,
          a: -1.5,
          t: 8,
          tMax: 10,
        },
      },
      correctValue: -12,
      unit: 'm',
      tolerancePercent: 2,
      numericalDiagnostics: {
        tooHigh:
          'Remember that area below the time axis (4th quadrant, negative velocity) contributes negative displacement. Do not add all areas as positive.',
        tooLow:
          'Check the triangle and rectangle geometry: from 4 to 8 s is a triangle of base 4 s and height -6 m/s (area = -12 m), not a full rectangle.',
        signOrMagnitude:
          'The negative area from 4 to 10 s (-24 m) is larger than the positive area from 0 to 4 s (+12 m), so net displacement must be negative.',
        defaultError:
          'Sum the three signed areas: A1 = +0.5(4)(6) = +12 m, A2 = 0.5(4)(-6) = -12 m, A3 = (2)(-6) = -12 m.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$v(0)=+6.0\text{ m/s},\; v(4)=0,\; v(8)=-6.0\text{ m/s},\; v(10)=-6.0\text{ m/s}$`,
        },
        {
          label: 'Formula',
          math: String.raw`$\Delta x = \text{Area}_{0\text{--}4} + \text{Area}_{4\text{--}8} + \text{Area}_{8\text{--}10}$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$\Delta x = \frac{1}{2}(4.0)(6.0) + \frac{1}{2}(4.0)(-6.0) + (2.0)(-6.0) = +12 - 12 - 12$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$\Delta x = -12\text{ m}$`,
        },
      ],
      canvasRef: 'AP Classroom R2 Q4 & 190678 Quiz Q11',
    },
    {
      id: 'u1-q5',
      subtopicId: 'u1-st2',
      type: 'multiple-choice',
      prompt: String.raw`A robot's $v(t)$ graph shows three segments: (I) from $0\text{ to }3\text{ s}$, $v$ increases linearly from $0$ to $+6\text{ m/s}$; (II) from $3\text{ to }6\text{ s}$, $v$ stays constant at $+6\text{ m/s}$; (III) from $6\text{ to }9\text{ s}$, $v$ decreases linearly from $+6\text{ m/s}$ to $0$. Which description of the robot's motion is accurate?`,
      choices: [
        String.raw`Moves forward with increasing speed, stops during $3\text{--}6\text{ s}$, then moves backward during $6\text{--}9\text{ s}$.`,
        String.raw`Moves forward with constant positive acceleration, moves forward at constant velocity, then slows down while still moving forward.`,
        String.raw`Moves at constant velocity during $0\text{--}3\text{ s}$, accelerates during $3\text{--}6\text{ s}$, and reverses direction at $t = 6\text{ s}$.`,
        String.raw`Reaches its maximum position at $t = 3\text{ s}$ and returns to the origin at $t = 9\text{ s}$.`,
      ],
      correctIndex: 1,
      distractorDiagnostics: {
        0: 'A flat horizontal line at v = +6 m/s means constant positive velocity, not at rest; and v > 0 in segment III means it is still moving forward while slowing.',
        2: 'Sloped v(t) means constant non-zero acceleration, while flat v(t) means zero acceleration (constant velocity). It never crosses v = 0 to reverse.',
        3: 'Because v >= 0 for the entire 0 to 9 s interval, the robot moves forward the whole time and reaches its maximum position at t = 9 s.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$\text{I: } 0 \to +6\text{ m/s};\quad \text{II: } +6\text{ m/s constant};\quad \text{III: } +6\text{ m/s} \to 0$`,
        },
        {
          label: 'Formula',
          math: String.raw`$a = \text{slope of } v(t), \quad \text{direction} = \text{sign of } v(t)$`,
        },
        {
          label: 'Analysis',
          math: String.raw`$\text{I: } v>0,\, a>0 \text{ (speeds up)};\quad \text{II: } v=+6,\, a=0 \text{ (constant } v\text{)};\quad \text{III: } v>0,\, a<0 \text{ (slows down forward)}$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$\text{Speeds up forward, cruises at constant velocity, then slows down while still moving forward.}$`,
        },
      ],
      canvasRef: 'AP Classroom R2 Q5',
    },
    {
      id: 'u1-q6',
      subtopicId: 'u1-st2',
      type: 'multiple-choice',
      prompt: String.raw`Three trials produce acceleration-time $a(t)$ graphs starting from rest ($v_0 = 0$): Trial A has constant $a = +4.0\text{ m/s}^2$ for $3.0\text{ s}$; Trial B has $a(t)$ increasing linearly from $0$ to $+6.0\text{ m/s}^2$ over $4.0\text{ s}$; Trial C has constant $a = +3.0\text{ m/s}^2$ for $5.0\text{ s}$. Which correctly compares their velocity changes $\Delta v$?`,
      choices: [
        String.raw`$\Delta v_C > \Delta v_A = \Delta v_B$`,
        String.raw`$\Delta v_B > \Delta v_C > \Delta v_A$`,
        String.raw`$\Delta v_A = \Delta v_B = \Delta v_C$`,
        String.raw`$\Delta v_A > \Delta v_C > \Delta v_B$`,
      ],
      correctIndex: 0,
      distractorDiagnostics: {
        1: 'For Trial B, a(t) is a triangle, not a rectangle, so its area is 0.5 * 4.0 * 6.0 = 12 m/s, not 24 m/s.',
        2: 'Trial C has area 3.0 * 5.0 = 15 m/s, which is greater than 12 m/s.',
        3: 'Compare the areas under a(t): A gives 4*3 = 12 m/s, B gives 0.5*4*6 = 12 m/s, and C gives 3*5 = 15 m/s.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$\text{A: } 4.0\text{ m/s}^2 \times 3.0\text{ s};\quad \text{B: triangle } 0\to 6.0\text{ m/s}^2 \text{ in } 4.0\text{ s};\quad \text{C: } 3.0\text{ m/s}^2 \times 5.0\text{ s}$`,
        },
        {
          label: 'Formula',
          math: String.raw`$\Delta v = \text{Area}_{a\text{-}t}$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$\Delta v_A = 4.0(3.0) = 12\text{ m/s},\quad \Delta v_B = \frac{1}{2}(4.0)(6.0) = 12\text{ m/s},\quad \Delta v_C = 3.0(5.0) = 15\text{ m/s}$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$\Delta v_C > \Delta v_A = \Delta v_B$`,
        },
      ],
      canvasRef: 'AP Classroom R2 Q10 & R3 Q5',
    },
    {
      id: 'u1-q7',
      subtopicId: 'u1-st2',
      type: 'multiple-choice',
      prompt: String.raw`On a position-time graph, Cart A follows the line $x_A(t) = 2.0 + 3.0t$ and Cart B follows $x_B(t) = 8.0 + 1.5t$ (with $x$ in meters and $t$ in seconds). Their lines intersect at $t = 4.0\text{ s}$. What is true at $t = 4.0\text{ s}$?`,
      choices: [
        String.raw`Both carts have the same velocity at $t = 4.0\text{ s}$.`,
        String.raw`Both carts are at the same position ($14\text{ m}$), and Cart A is moving faster than Cart B.`,
        String.raw`Cart B overtakes Cart A because Cart B started ahead.`,
        String.raw`Both carts have the same acceleration ($14\text{ m/s}^2$).`,
      ],
      correctIndex: 1,
      distractorDiagnostics: {
        0: 'Intersection on an x(t) graph means identical position, not identical velocity. Velocity is the slope: v_A = 3.0 m/s and v_B = 1.5 m/s.',
        2: 'Cart B started ahead at x = 8.0 m, so the faster Cart A catches up and overtakes Cart B at t = 4.0 s.',
        3: 'Both x(t) graphs are straight lines, so both carts have zero acceleration.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$x_A(t) = 2.0 + 3.0t,\quad x_B(t) = 8.0 + 1.5t$`,
        },
        {
          label: 'Formula',
          math: String.raw`$v = \text{slope of } x(t),\quad \text{intersection: } x_A(t) = x_B(t)$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$x_A(4.0) = x_B(4.0) = 14\text{ m};\quad v_A = 3.0\text{ m/s} > v_B = 1.5\text{ m/s}$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$\text{Same position } (14\text{ m}) \text{ at } t = 4.0\text{ s}, \text{ with } v_A > v_B.$`,
        },
      ],
      canvasRef: 'AP Classroom R3 Q13',
    },
    {
      id: 'u1-q8',
      subtopicId: 'u1-st3',
      type: 'numerical',
      prompt: String.raw`A glider's velocity along a track is given by $v(t) = 4.2 - 1.4t$ (with $v$ in $\text{m/s}$ and $t$ in $\text{s}$). What is the glider's displacement from $t = 0\text{ s}$ until the instant it momentarily comes to rest?`,
      correctValue: 6.3,
      unit: 'm',
      tolerancePercent: 2,
      numericalDiagnostics: {
        tooHigh:
          'Did you forget the factor of 1/2 in Delta x = (1/2) v0 t or in (1/2) a t^2? Average velocity during uniform deceleration to rest is v0/2.',
        tooLow:
          '3.0 s is the time to come to rest, not the displacement. Multiply average velocity (2.1 m/s) by 3.0 s.',
        signOrMagnitude:
          'Velocity is positive from t = 0 to t = 3.0 s, so the displacement during this interval is positive.',
        defaultError:
          'Set v(t) = 0 to find t = 3.0 s, then compute Delta x = v0*t + 0.5*a*t^2 = 4.2(3.0) - 0.5(1.4)(3.0)^2.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$v_0 = 4.2\text{ m/s},\quad a = -1.4\text{ m/s}^2,\quad v_f = 0$`,
        },
        {
          label: 'Formula',
          math: String.raw`$v_f = v_0 + at \implies t = \frac{v_f - v_0}{a}, \quad \Delta x = \frac{1}{2}(v_0 + v_f)t$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$t = \frac{0 - 4.2}{-1.4} = 3.0\text{ s} \implies \Delta x = \frac{1}{2}(4.2 + 0)(3.0)$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$\Delta x = 6.3\text{ m}$`,
        },
      ],
      canvasRef: 'AP Classroom R1 Q5',
    },
    {
      id: 'u1-q9',
      subtopicId: 'u1-st3',
      type: 'multiple-choice',
      prompt: String.raw`A model rocket launches vertically from rest with constant upward acceleration $a$ for a burn time $t_1$, after which the engine shuts off and the rocket coasts upward in free fall under gravity $g$. Which expression gives the rocket's maximum height $h_{\max}$?`,
      choices: [
        String.raw`$\frac{1}{2}at_1^2$`,
        String.raw`$\frac{1}{2}at_1^2 + \frac{a^2 t_1^2}{2g}$`,
        String.raw`$\frac{1}{2}(a - g)t_1^2$`,
        String.raw`$\frac{a^2 t_1^2}{2g}$`,
      ],
      correctIndex: 1,
      distractorDiagnostics: {
        0: 'This gives only the burnout height h1 at engine cutoff; the rocket continues coasting upward with speed v1 = a*t1.',
        2: 'Engine cutoff does not mean subtracting g during Stage 1; Stage 1 has net upward acceleration a, followed by a separate Stage 2 coasting phase.',
        3: 'This gives only the Stage 2 coasting distance h2 after burnout, omitting the height h1 already gained during the burn.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$\text{Stage 1: } v_0 = 0,\; a_{\text{up}} = a,\; \Delta t = t_1;\quad \text{Stage 2: } a_{\text{coast}} = -g,\; v_{\text{apex}} = 0$`,
        },
        {
          label: 'Formula',
          math: String.raw`$h_1 = \frac{1}{2}at_1^2,\quad v_1 = at_1,\quad h_2 = \frac{v_1^2}{2g}$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$h_{\max} = h_1 + h_2 = \frac{1}{2}at_1^2 + \frac{(at_1)^2}{2g}$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$h_{\max} = \frac{1}{2}at_1^2 + \frac{a^2 t_1^2}{2g}$`,
        },
      ],
      canvasRef: 'AP Classroom R2 Q15',
    },
    {
      id: 'u1-q10',
      subtopicId: 'u1-st3',
      type: 'numerical',
      prompt: String.raw`A stone is dropped from rest from a $19.6\text{ m}$ roof and takes $2.0\text{ s}$ to hit the ground. How long does a second stone dropped from rest take to fall from a $78.4\text{ m}$ bridge? (Use $g = 9.8\text{ m/s}^2$.)`,
      correctValue: 4.0,
      unit: 's',
      tolerancePercent: 2,
      numericalDiagnostics: {
        tooHigh:
          'Fall height quadrupled (4x), so fall time does NOT quadruple (8.0 s). Because y = (1/2)g t^2, time scales as sqrt(y).',
        tooLow:
          'Check t = sqrt(2h / g): sqrt(2 * 78.4 / 9.8) = sqrt(16).',
        signOrMagnitude: 'Time intervals are always positive.',
        defaultError:
          'Use Delta y = -0.5 * g * t^2 with Delta y = -78.4 m and g = 9.8 m/s^2.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$\Delta y = -78.4\text{ m},\quad v_0 = 0,\quad a = -g = -9.8\text{ m/s}^2$`,
        },
        {
          label: 'Formula',
          math: String.raw`$\Delta y = -\frac{1}{2}gt^2 \implies t = \sqrt{\frac{2|\Delta y|}{g}}$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$t = \sqrt{\frac{2(78.4)}{9.8}} = \sqrt{16.0}$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$t = 4.0\text{ s}$`,
        },
      ],
      canvasRef: '190678 Vertical Motion Worksheet A6',
    },
    {
      id: 'u1-q11',
      subtopicId: 'u1-st4',
      type: 'multiple-choice',
      prompt: String.raw`Students release a cart from rest at the top of an incline and measure displacement $\Delta x$ and time $t$. To linearize the data, they plot $\Delta x$ on the vertical axis versus $t^2$ on the horizontal axis and obtain a best-fit line with slope $m = 1.6\text{ m/s}^2$. What is the cart's acceleration $a$?`,
      lab: {
        mode: 'function-explorer',
        title: 'Linearizing Quadratic Kinematics Data',
        caption: 'Compare the curved x(t) = (1/2)a*t^2 parabola with its linearized slope m = (1/2)a.',
        preset: 'quadratic-fit',
        xLabel: 't',
        xUnit: 's',
        yLabel: 'Δx',
        yUnit: 'm',
        defaults: {
          paramA: 3.2,
          operatingX: 2,
          xMin: 0,
          xMax: 4,
        },
      },
      choices: [
        String.raw`$0.80\text{ m/s}^2$`,
        String.raw`$1.6\text{ m/s}^2$`,
        String.raw`$3.2\text{ m/s}^2$`,
        String.raw`$6.4\text{ m/s}^2$`,
      ],
      correctIndex: 2,
      distractorDiagnostics: {
        0: 'You divided the slope by 2 instead of multiplying by 2. Since slope = (1/2)a, a = 2 * slope.',
        1: 'The slope of Delta x vs t^2 equals (1/2)a, not a directly.',
        3: 'Do not square or multiply by 4; simply solve m = (1/2)a for a = 2m.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$v_0 = 0,\quad \text{slope of } (\Delta x \text{ vs. } t^2) = m = 1.6\text{ m/s}^2$`,
        },
        {
          label: 'Formula',
          math: String.raw`$\Delta x = \left(\frac{1}{2}a\right)t^2 \implies m = \frac{1}{2}a \implies a = 2m$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$a = 2(1.6\text{ m/s}^2)$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$a = 3.2\text{ m/s}^2$`,
        },
      ],
      canvasRef: 'AP Classroom R1 Q16',
    },
    {
      id: 'u1-q12',
      subtopicId: 'u1-st4',
      type: 'multiple-choice',
      prompt: String.raw`In the Engineering Gravity Car & 3D Puzzle Cube units, a prototype uses $0.10\text{ m}$-diameter drive wheels that complete $5.0$ full revolutions without slipping, and its chassis is sketched on $30^\circ$ isometric paper. Which statement is correct?`,
      choices: [
        String.raw`The car travels $0.50\text{ m}$ and isometric axes compress vertical edges by $50\%$.`,
        String.raw`The car travels $5.0\pi(0.10) \approx 1.57\text{ m}$ and all three $30^\circ$ isometric axes preserve true relative edge lengths.`,
        String.raw`The car travels $5.0\pi(0.10)^2 \approx 0.16\text{ m}$ and hidden interior edges are omitted from isometric sketches.`,
        String.raw`The car travels $\pi(0.10) \approx 0.31\text{ m}$ regardless of wheel revolutions.`,
      ],
      correctIndex: 1,
      distractorDiagnostics: {
        0: 'You multiplied revolutions by diameter instead of circumference (pi*d), and isometric axes do not differentially compress vertical edges.',
        2: 'Wheel travel per revolution uses circumference (pi*d), not area (pi*d^2); and hidden edges are drawn as dashed lines when needed.',
        3: 'pi*d is the distance for 1 revolution; multiply by N = 5.0 revolutions.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$d = 0.10\text{ m},\quad N_{\text{rev}} = 5.0,\quad 30^\circ \text{ isometric grid}$`,
        },
        {
          label: 'Formula',
          math: String.raw`$\Delta x_{\text{car}} = N_{\text{rev}}(\pi d)$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$\Delta x_{\text{car}} = 5.0 \times \pi(0.10\text{ m}) \approx 1.57\text{ m}$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$\Delta x_{\text{car}} \approx 1.57\text{ m}; \text{ isometric axes preserve equal scale along all 3 axes.}$`,
        },
      ],
      canvasRef: '190678 3D Puzzle Cube Project.docx & Gravity_Car_Challenge_Project.docx',
    },
  ],
  redemptionQuestions: [
    {
      id: 'u1-rq1',
      subtopicId: 'u1-st1',
      type: 'numerical',
      prompt: String.raw`A delivery drone flies $600\text{ m}$ East and then $800\text{ m}$ North. How many meters shorter is its straight-line displacement magnitude than the total path distance it flew?`,
      correctValue: 400,
      unit: 'm',
      tolerancePercent: 2,
      numericalDiagnostics: {
        tooHigh:
          '1000 m is the displacement magnitude itself, and 1400 m is the total path distance. Subtract them: 1400 - 1000.',
        tooLow: 'Check the 3-4-5 right triangle: sqrt(600^2 + 800^2) = 1000 m.',
        signOrMagnitude: 'Path difference is positive (distance >= displacement).',
        defaultError:
          'Compute path distance d = 600 + 800 = 1400 m, displacement |Delta r| = sqrt(600^2 + 800^2) = 1000 m, then subtract.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$\Delta x = 600\text{ m},\quad \Delta y = 800\text{ m}$`,
        },
        {
          label: 'Formula',
          math: String.raw`$d = |\Delta x| + |\Delta y|, \quad |\Delta \vec{r}| = \sqrt{\Delta x^2 + \Delta y^2}, \quad \text{diff} = d - |\Delta \vec{r}|$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$d = 1400\text{ m},\quad |\Delta \vec{r}| = \sqrt{600^2 + 800^2} = 1000\text{ m} \implies 1400 - 1000$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$400\text{ m}$`,
        },
      ],
      canvasRef: '190678 Distance_Displacement_Worksheet.docx',
    },
    {
      id: 'u1-rq2',
      subtopicId: 'u1-st2',
      type: 'numerical',
      prompt: String.raw`An object's velocity-time graph follows $v(t) = 8.0 - 2.0t$ (in $\text{m/s}$) from $t = 0\text{ s}$ to $t = 10.0\text{ s}$, crossing zero at $t = 4.0\text{ s}$. What is the net displacement $\Delta x$ over the full $10.0\text{ s}$?`,
      lab: {
        mode: 'kinematics-motion',
        title: 'Turnaround v(t) Area Lab',
        caption: 'Compare positive area (0 to 4 s) and negative area (4 to 10 s).',
        defaults: {
          x0: 0,
          v0: 8,
          a: -2,
          t: 10,
          tMax: 10,
        },
      },
      correctValue: -20,
      unit: 'm',
      tolerancePercent: 2,
      numericalDiagnostics: {
        tooHigh:
          'You likely added the two triangle areas instead of subtracting the area below the t-axis (from t = 4 s to t = 10 s).',
        tooLow:
          'Check the second triangle: base = 10 - 4 = 6.0 s and height = -12 m/s, giving area = -36 m.',
        signOrMagnitude:
          'Because the negative area (-36 m) exceeds the positive area (+16 m), net displacement is negative.',
        defaultError:
          'Compute A_pos = 0.5(4.0)(8.0) = +16 m and A_neg = 0.5(6.0)(-12.0) = -36 m, then add them.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$v(0) = +8.0\text{ m/s},\quad v(4.0) = 0,\quad v(10.0) = -12.0\text{ m/s}$`,
        },
        {
          label: 'Formula',
          math: String.raw`$\Delta x = \text{Area}_{0\text{--}4} + \text{Area}_{4\text{--}10}$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$\Delta x = \frac{1}{2}(4.0)(8.0) + \frac{1}{2}(6.0)(-12.0) = +16 - 36$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$\Delta x = -20\text{ m}$`,
        },
      ],
      canvasRef: 'AP Classroom R3 Q10 & 190678 Worksheet 2',
    },
    {
      id: 'u1-rq3',
      subtopicId: 'u1-st2',
      type: 'multiple-choice',
      prompt: String.raw`Which combination of velocity $v$ and acceleration $a$ guarantees that an object is slowing down?`,
      choices: [
        String.raw`Whenever $a < 0$, regardless of the sign of $v$.`,
        String.raw`$v < 0$ and $a < 0$ at the same time.`,
        String.raw`$v$ and $a$ have opposite signs ($v > 0, a < 0$ or $v < 0, a > 0$).`,
        String.raw`Whenever $v$ is negative.`,
      ],
      correctIndex: 2,
      distractorDiagnostics: {
        0: 'Negative acceleration with negative velocity (v < 0, a < 0) makes the object speed up in the negative direction.',
        1: 'Same signs for v and a always mean speeding up—here, faster in the negative direction.',
        3: 'A negative velocity only tells you the direction of motion, not whether speed is increasing or decreasing.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$\text{Speed } S = |v|$`,
        },
        {
          label: 'Principle',
          math: String.raw`$\text{Slowing down} \iff |v| \text{ decreases} \iff v \cdot a < 0$`,
        },
        {
          label: 'Analysis',
          math: String.raw`$\text{Opposite signs pull } v \text{ toward zero; same signs push } v \text{ away from zero.}$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$v \text{ and } a \text{ have opposite signs.}$`,
        },
      ],
      canvasRef: '188540 Copy_of_Key-_Stacks_of_Kinematic_Curves.pdf',
    },
    {
      id: 'u1-rq4',
      subtopicId: 'u1-st3',
      type: 'numerical',
      prompt: String.raw`A ball is thrown straight upward from ground level at $14.7\text{ m/s}$. What is its total flight time until it returns to ground level? (Use $g = 9.8\text{ m/s}^2$.)`,
      lab: {
        mode: 'kinematics-motion',
        title: 'Vertical Throw Symmetry Lab',
        caption: 'Verify that time up equals time down for symmetric level-ground vertical motion.',
        defaults: {
          x0: 0,
          v0: 14.7,
          a: -9.8,
          t: 3.0,
          tMax: 3.5,
        },
      },
      correctValue: 3.0,
      unit: 's',
      tolerancePercent: 2,
      numericalDiagnostics: {
        tooHigh:
          'Check t_total = 2 * v0 / g = 2 * 14.7 / 9.8.',
        tooLow:
          '1.5 s is only the time to reach the apex. Double it for the full up-and-down flight.',
        signOrMagnitude: 'Total flight time is positive.',
        defaultError:
          'Find time to apex t_up = v0 / g = 14.7 / 9.8 = 1.5 s, then double it for total flight time.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$v_0 = +14.7\text{ m/s},\quad a = -9.8\text{ m/s}^2,\quad \Delta y = 0$`,
        },
        {
          label: 'Formula',
          math: String.raw`$T = \frac{2v_0}{g}$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$T = \frac{2(14.7)}{9.8} = \frac{29.4}{9.8}$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$T = 3.0\text{ s}\quad (\text{apex height } H = 11.0\text{ m})$`,
        },
      ],
      canvasRef: '188540 Free_Fall_intro_key.pdf',
    },
    {
      id: 'u1-rq5',
      subtopicId: 'u1-st4',
      type: 'multiple-choice',
      prompt: String.raw`A student wants to determine $g$ by linearizing the pendulum period equation $T = 2\pi\sqrt{\frac{L}{g}}$. If the student plots $T^2$ on the vertical axis and $L$ on the horizontal axis, what does the slope $m$ equal, and how is $g$ calculated?`,
      choices: [
        String.raw`$m = \frac{2\pi}{g}$, so $g = \frac{2\pi}{m}$`,
        String.raw`$m = \frac{4\pi^2}{g}$, so $g = \frac{4\pi^2}{m}$`,
        String.raw`$m = \frac{g}{4\pi^2}$, so $g = 4\pi^2 m$`,
        String.raw`$m = 4\pi^2 g$, so $g = \frac{m}{4\pi^2}$`,
      ],
      correctIndex: 1,
      distractorDiagnostics: {
        0: 'You forgot to square 2*pi when squaring both sides of T = 2*pi*sqrt(L/g).',
        2: 'g is in the denominator of T^2 = (4*pi^2 / g) L, so slope m = 4*pi^2 / g, not g / (4*pi^2).',
        3: 'Since T^2 is inversely proportional to g, g cannot be in the numerator of the slope.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$T = 2\pi\sqrt{\frac{L}{g}},\quad y = T^2,\quad x = L$`,
        },
        {
          label: 'Formula',
          math: String.raw`$T^2 = \left(\frac{4\pi^2}{g}\right)L$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$m = \frac{4\pi^2}{g} \implies g = \frac{4\pi^2}{m}$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$m = \frac{4\pi^2}{g},\quad g = \frac{4\pi^2}{m}$`,
        },
      ],
      canvasRef: '188540 Copy_of_Graph_Linearization_-_Jensen.doc.pdf',
    },
  ],
}

export default unit1
