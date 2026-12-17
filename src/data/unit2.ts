import type { UnitData } from '../types/curriculum'

export const unit2: UnitData = {
  id: 'unit-2',
  number: 2,
  title: '2D Projectiles, Relative Motion & Azimuth Targeting',
  subtitle:
    'Independent x/y motion, riverboat relative velocity, symmetric & cliff/roof launches, and 000°-360° azimuth targeting',
  estimatedMinutes: 22,
  canvasSources: [
    '188540: 2D_Relative_Motion_Key.pdf & scoring_guide_relative_motion_river_frq.pdf',
    '188540: lecture_problems_projectiles.pdf & Scoring_Guide_-_horizontal_launch_FRQ.pdf',
    '190678: 2D Motion: Projectiles (29 slides)',
    '190678: Projectile Practice 1 & Projectile Practice 3 (Azimuth)',
    '190678: 2D_Projectile_Motion_Review.docx & 2D_Projectile_Motion_Quiz_Answer_Key.docx',
    'AP Classroom: R1 Q1, Q7, Q15; R3 Q4, Q12',
  ],
  subtopics: [
    {
      id: 'u2-st1',
      title: 'Vectors & 2D Relative Motion (Riverboat Crossing)',
      canvasReferences: [
        '188540: 2D_Relative_Motion_Key.pdf',
        '188540: scoring_guide_relative_motion_river_frq.pdf',
      ],
      keyFormulas: [
        String.raw`$\vec{v}_{B/G} = \vec{v}_{B/W} + \vec{v}_{W/G}$`,
        String.raw`$t_{\text{cross}} = \frac{W}{v_{B/W,\perp}}$`,
        String.raw`$d_{\text{drift}} = v_{W/G}\, t_{\text{cross}}$`,
      ],
      selfStudyNote:
        'Perpendicular velocity components are independent: river current affects downstream drift and ground speed, but NEVER changes crossing time when aiming straight across.',
    },
    {
      id: 'u2-st2',
      title: 'Level-Ground Projectiles (R, H, T, Complementary Angles & Speed)',
      canvasReferences: [
        '190678: Projectile Practice 1',
        'AP Classroom: R1 Q1, Q7, Q15; R3 Q12',
      ],
      keyFormulas: [
        String.raw`$v_x = v_0\cos\theta$, $v_{y0} = v_0\sin\theta$`,
        String.raw`$T = \frac{2v_{y0}}{g}$, $H = \frac{v_{y0}^2}{2g}$, $R = \frac{v_0^2\sin(2\theta)}{g}$`,
        String.raw`$v(t) = \sqrt{v_x^2 + v_y(t)^2}$`,
      ],
      selfStudyNote:
        'At the apex, vy = 0 so speed is minimum (vx = v0 cos theta), NOT zero! Complementary angles (e.g. 25 and 65 deg) give equal range, while the higher angle has longer flight time.',
    },
    {
      id: 'u2-st3',
      title: 'Asymmetric Launches (Horizontal Roof, Cliff & Quadratic Time)',
      canvasReferences: [
        '188540: Scoring_Guide_-_horizontal_launch_FRQ.pdf',
        '190678: 2D Motion Projectiles Slides 14-19',
        'AP Classroom: R3 Q4',
      ],
      keyFormulas: [
        String.raw`$t_{\text{horiz}} = \sqrt{\frac{2h}{g}}$`,
        String.raw`$4.9t^2 - v_{y0}t + (y - y_0) = 0$`,
        String.raw`$t = \frac{v_{y0} \pm \sqrt{v_{y0}^2 - 19.6(y - y_0)}}{9.8}$`,
      ],
      selfStudyNote:
        'For a horizontal launch (vy0 = 0), fall time depends ONLY on height h. For angled cliff/roof landings, solve the vertical quadratic for t, rejecting negative roots and picking the descending root for higher roofs.',
    },
    {
      id: 'u2-st4',
      title: 'Azimuth Navigation (000°-360°) & Wall Clearance',
      canvasReferences: [
        '190678: Projectile Practice 3: Aiming at a Target',
        '190678: 2D_Projectile_Motion_Quiz_Answer_Key.docx (Q10-13)',
      ],
      keyFormulas: [
        String.raw`$\text{ref} = \tan^{-1}\!\left(\frac{|\Delta E|}{|\Delta N|}\right)$`,
        String.raw`$\theta_{\text{low}} = \frac{1}{2}\sin^{-1}\!\left(\frac{gR}{v^2}\right),\; \theta_{\text{high}} = 90^\circ - \theta_{\text{low}}$`,
      ],
      selfStudyNote:
        'Azimuth is measured clockwise from North (N=000, E=090, S=180, W=270). Target is out of range if gR/v^2 > 1. Use the high angle to clear mid-path walls.',
    },
  ],
  reviewCards: [
    {
      id: 'u2-rc1',
      subtopicId: 'u2-st1',
      title: 'Riverboat Relative Velocity Independence',
      intuition:
        'Aiming a boat straight across a river means its cross-river speed determines crossing time alone. The river current simply carries it downstream during that time.',
      keyPoints: [
        String.raw`Perpendicular velocity components are completely independent: only the cross-river component $v_{\text{boat},\perp}$ determines crossing time $t_{\text{cross}} = W / v_{\text{boat},\perp}$.`,
        String.raw`Downstream drift equals the river current multiplied by crossing time ($d_{\text{drift}} = v_{\text{river}}\,t_{\text{cross}}$), while ground speed is $\sqrt{v_{\text{boat}}^2 + v_{\text{river}}^2}$.`,
        'To land directly opposite your starting point (zero drift), you must aim upstream so your upstream component cancels the river current, which reduces cross-river speed and increases crossing time.',
      ],
      whenToUse:
        'Use this whenever a boat crosses a flowing river or an airplane flies through a crosswind and you need crossing time, drift, or ground speed.',
      examTrap:
        String.raw`Never divide river width $W$ by the diagonal ground speed $\sqrt{v_{\text{boat}}^2 + v_{\text{river}}^2}$ to find crossing time—use only the velocity component perpendicular to the banks.`,
      featuredEquation: String.raw`$$t_{\text{cross}} = \frac{W}{v_{\text{boat}}}, \quad d_{\text{drift}} = v_{\text{river}}\cdot t_{\text{cross}}$$`,
      symbols: [
        {
          symbol: '$W$',
          meaning: 'River width',
          unit: 'm',
        },
      ],
      lab: {
        mode: 'kinematics-motion',
        title: 'Cross-River vs. Drift Motion',
        defaults: {
          x0: 0,
          v0: 3,
          a: 0,
          t: 4,
          tMax: 8,
        },
      },
      quickCheck: {
        prompt: 'If the river current doubles, what happens to the crossing time?',
        answer: 'Unchanged.',
        explanation: 'Current is perpendicular to the cross-river width W.',
      },
    },
    {
      id: 'u2-rc2',
      subtopicId: 'u2-st2',
      title: 'Level-Ground Projectile Symmetry & Apex Speed',
      intuition:
        'Horizontal velocity vx stays constant while vy drops at 9.8 m/s^2. Speed follows a smooth U-shape that dips to vx at the peak—never hitting zero unless launched straight up.',
      keyPoints: [
        String.raw`Horizontal motion has zero acceleration ($a_x = 0$, $v_x = v_0\cos\theta_0$ constant), while vertical motion is pure free fall ($a_y = -g$, $v_{y0} = v_0\sin\theta_0$).`,
        String.raw`At the apex, $v_y = 0$, so the projectile's speed reaches its minimum value $v_{\text{apex}} = v_0\cos\theta_0$—not zero—while acceleration remains $g$ downward.`,
        String.raw`On level ground, flight time $T = 2v_{y0}/g$ and max height $H = v_{y0}^2/(2g)$ depend solely on the vertical launch component $v_{y0}$.`,
      ],
      whenToUse:
        'Use this for angled launches from flat ground when asked for apex speed, maximum height, total flight time, or speed-vs-time graphs.',
      examTrap:
        String.raw`Don't set speed equal to zero at the top of a 2D arc—only $v_y = 0$ at the apex, while horizontal speed $v_x = v_0\cos\theta_0$ continues unchanged.`,
      featuredEquation: String.raw`$$v_{\text{apex}} = v_0\cos\theta_0, \quad H = \frac{(v_0\sin\theta_0)^2}{2g}$$`,
      symbols: [
        {
          symbol: '$H$',
          meaning: 'Maximum height',
          unit: 'm',
        },
      ],
      lab: {
        mode: 'projectile-lab',
        title: '2D Projectile Trajectory & Velocity Vectors',
        defaults: {
          v0: 22,
          theta: 40,
          y0: 0,
          g: 9.8,
        },
      },
      quickCheck: {
        prompt: 'Ball A (8 m/s at 60 deg) vs Ball B (8 m/s at 30 deg): which stays in air longer?',
        answer: 'Ball A (60 deg).',
        explanation: 'Larger sin(theta) gives larger vy0, so T = 2*vy0/g is longer.',
      },
    },
    {
      id: 'u2-rc3',
      subtopicId: 'u2-st2',
      title: 'Complementary Angles & Range Scaling',
      intuition:
        'Launch angles summing to 90 deg give identical level-ground range because sin(2 theta) = sin(2(90-theta)). Doubling launch speed quadruples both max height and range.',
      keyPoints: [
        String.raw`Level-ground range $R = \frac{v_0^2\sin(2\theta)}{g}$ peaks at $\theta = 45^\circ$ (where $\sin 90^\circ = 1$) and scales quadratically with launch speed ($R \propto v_0^2$).`,
        String.raw`Complementary angles ($\theta_1 + \theta_2 = 90^\circ$, like $25^\circ$ and $65^\circ$) produce identical level-ground range because $\sin(2\theta_1) = \sin(2\theta_2)$.`,
        'Between two complementary angles with the same range, the higher angle reaches a greater apex height and stays in the air longer.',
      ],
      whenToUse:
        'Use this when comparing ranges, flight times, or heights of projectiles launched from and landing on level ground at different speeds or angles.',
      examTrap:
        String.raw`Only apply $R = \frac{v_0^2\sin(2\theta)}{g}$ when launch and landing heights are equal—if launching off a cliff or onto a roof, the range formula fails.`,
      featuredEquation: String.raw`$$R = \frac{v_0^2 \sin(2\theta)}{g}$$`,
      symbols: [
        {
          symbol: '$R$',
          meaning: 'Level-ground horizontal range',
          unit: 'm',
        },
      ],
      lab: {
        mode: 'projectile-lab',
        title: 'Complementary Angle Range Explorer',
        defaults: {
          v0: 25,
          theta: 25,
          y0: 0,
          g: 9.8,
        },
      },
      quickCheck: {
        prompt: 'If v0 triples at fixed angle, by what factor does range R increase?',
        answer: '9x',
        explanation: 'R is proportional to v0^2.',
      },
    },
    {
      id: 'u2-rc4',
      subtopicId: 'u2-st3',
      title: 'Horizontal Launch from Height h',
      intuition:
        'A ball rolled off a cliff or roof starts with vy0 = 0, so it hits the ground at the exact same time as a ball dropped from rest from the same height.',
      keyPoints: [
        String.raw`A horizontal launch means $\theta_0 = 0^\circ$, so $v_{y0} = 0$ and $v_{x0} = v_0$; vertical drop time $t = \sqrt{2h/g}$ depends only on height $h$, not horizontal speed.`,
        String.raw`Horizontal distance traveled before impact is $x = v_{0x} t = v_0 \sqrt{2h/g}$, so doubling launch speed doubles horizontal range from the same cliff.`,
        String.raw`Impact speed combines both perpendicular components: $v_{\text{impact}} = \sqrt{v_x^2 + v_y^2} = \sqrt{v_0^2 + 2gh}$.`,
      ],
      whenToUse:
        'Use this whenever an object rolls off a table, cliff, or horizontal ramp ($\theta_0 = 0^\circ$) and falls a known vertical height $h$.',
      examTrap:
        String.raw`Don't think a faster horizontal launch stays in the air longer—air time depends strictly on vertical drop $h$, so a dropped ball and a horizontally fired ball hit simultaneously.`,
      featuredEquation: String.raw`$$t = \sqrt{\frac{2h}{g}}, \quad x = v_{0x} t$$`,
      symbols: [
        {
          symbol: '$h$',
          meaning: 'Launch height above landing',
          unit: 'm',
        },
      ],
      lab: {
        mode: 'projectile-lab',
        title: 'Horizontal Roof Launch Lab',
        defaults: {
          v0: 15,
          theta: 0,
          y0: 10,
          g: 9.8,
        },
      },
      quickCheck: {
        prompt: 'Ball A rolls off a 10 m roof at 5 m/s; Ball B is dropped from 10 m. Who lands first?',
        answer: 'They land simultaneously.',
        explanation: 'Both have vy0 = 0 and fall the same 10 m.',
      },
    },
    {
      id: 'u2-rc5',
      subtopicId: 'u2-st3',
      title: 'Quadratic Flight Time for Cliff & Roof Landings',
      intuition:
        'When landing height y differs from y0, set y = y0 + vy0*t - 4.9t^2. Two positive roots for a higher roof mean passing that height on the way up, then landing on the way down.',
      keyPoints: [
        String.raw`When $y \ne y_0$, substitute $\Delta y = y - y_0$ into $\Delta y = v_{y0}t - \frac{1}{2}gt^2$ to form a quadratic in $t$ ($4.9t^2 - v_{y0}t + \Delta y = 0$).`,
        'If landing on a lower surface ($\Delta y < 0$), one root is negative (unphysical) and one is positive; take the positive root for flight time.',
        'If landing on a higher roof ($\Delta y > 0$), two positive roots appear: the smaller root is passing roof level on the way up, and the larger root is landing on the way down.',
      ],
      whenToUse:
        'Use this whenever a projectile is launched at an angle from an elevated cliff or toward a target at a different height ($y \ne y_0$).',
      examTrap:
        'When landing on a higher roof, do not pick the smaller positive time root—the projectile must pass roof height on the way up before landing on the roof on the way down.',
      featuredEquation: String.raw`$$t = \frac{v_{y0} \pm \sqrt{v_{y0}^2 - 19.6(y - y_0)}}{9.8}$$`,
      symbols: [
        {
          symbol: String.raw`$y - y_0$`,
          meaning: 'Vertical displacement (+ higher, - lower)',
          unit: 'm',
        },
      ],
      lab: {
        mode: 'projectile-lab',
        title: 'Elevated Cliff Launch Lab',
        defaults: {
          v0: 15,
          theta: 30,
          y0: 10,
          g: 9.8,
        },
      },
      quickCheck: {
        prompt: 'What does a negative value under the square root mean?',
        answer: 'The projectile never reaches that height.',
        explanation: 'Target height exceeds maximum apex height.',
      },
    },
    {
      id: 'u2-rc6',
      subtopicId: 'u2-st4',
      title: 'Azimuth (000°-360°) & High/Low Elevation Targeting',
      intuition:
        'Compute Delta E and Delta N to find horizontal range d and quadrant azimuth clockwise from North. Then solve sin(2 theta) = gR/v^2 for both low (fast) and high (wall-clearing) shots.',
      keyPoints: [
        String.raw`Azimuth bearings are measured clockwise from North ($000^\circ$ = N, $090^\circ$ = E, $180^\circ$ = S, $270^\circ$ = W); find $\text{ref} = \tan^{-1}(|\Delta E|/|\Delta N|)$ and convert by quadrant.`,
        String.raw`From $\sin(2\theta) = gR/v^2$, if $gR/v^2 > 1$ the target is out of range; otherwise you get a fast low angle $\theta_{\text{low}}$ and a lobbed high angle $\theta_{\text{high}} = 90^\circ - \theta_{\text{low}}$.`,
        'Choose the high elevation angle whenever the projectile must clear a mid-path wall or obstacle, and verify its height at the wall distance $x_{\text{wall}}$.',
      ],
      whenToUse:
        'Use this for 3D targeting problems giving East/North coordinates, azimuth bearings, or requiring a projectile to clear an intermediate wall.',
      examTrap:
        'Don\'t measure azimuth counterclockwise from the $+x$ (East) axis like standard math polar angles—azimuth always starts at North ($000^\circ$) and sweeps clockwise.',
      featuredEquation: String.raw`$$\theta_{\text{low}} = \frac{1}{2}\sin^{-1}\!\left(\frac{gR}{v^2}\right), \quad \theta_{\text{high}} = 90^\circ - \theta_{\text{low}}$$`,
      symbols: [
        {
          symbol: '$R$',
          meaning: 'Horizontal distance d to target',
          unit: 'm',
        },
      ],
      lab: {
        mode: 'projectile-lab',
        title: 'Wall-Clearance High vs. Low Shot Lab',
        defaults: {
          v0: 25,
          theta: 65.6,
          y0: 0,
          g: 9.8,
        },
      },
      quickCheck: {
        prompt: 'Target is 72 m west and 96 m north. What is the azimuth?',
        answer: '323.1 deg',
        explanation: 'ref = atan(72/96) = 36.9 deg; NW quadrant -> 360 - 36.9 = 323.1 deg.',
      },
    },
  ],
  questions: [
    {
      id: 'u2-q1',
      subtopicId: 'u2-st1',
      type: 'numerical',
      prompt: String.raw`A rescue boat aims straight North across a $120\text{ m}$-wide river at $4.0\text{ m/s}$ relative to the water. The river current flows East at $3.0\text{ m/s}$ relative to the ground. How far downstream (East) does the boat drift by the time it reaches the opposite bank?`,
      correctValue: 90,
      unit: 'm',
      tolerancePercent: 2,
      numericalDiagnostics: {
        tooHigh:
          'Do not divide 120 m by the resultant ground speed (5.0 m/s); crossing time uses only the perpendicular cross-river speed (4.0 m/s).',
        tooLow:
          '30 s is the crossing time, not the downstream drift. Multiply t_cross = 30 s by the river speed (3.0 m/s).',
        signOrMagnitude: 'Downstream drift distance is positive.',
        defaultError:
          'First find t_cross = W / v_boat = 120 / 4.0 = 30 s, then find drift = v_river * t_cross.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$W = 120\text{ m},\quad v_{B/W,\perp} = 4.0\text{ m/s},\quad v_{W/G} = 3.0\text{ m/s}$`,
        },
        {
          label: 'Formula',
          math: String.raw`$t_{\text{cross}} = \frac{W}{v_{B/W,\perp}}, \quad d_{\text{drift}} = v_{W/G}\,t_{\text{cross}}$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$t_{\text{cross}} = \frac{120}{4.0} = 30\text{ s} \implies d_{\text{drift}} = (3.0)(30)$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$d_{\text{drift}} = 90\text{ m}$`,
        },
      ],
      canvasRef: '188540 2D_Relative_Motion_Key / river FRQ',
    },
    {
      id: 'u2-q2',
      subtopicId: 'u2-st1',
      type: 'multiple-choice',
      prompt: String.raw`A swimmer aims straight across a river of fixed width $W$ at constant speed $v_{S/W}$ relative to the water. If the river current $v_{W/G}$ suddenly doubles, what happens to the crossing time and the swimmer's speed relative to the ground?`,
      choices: [
        String.raw`Crossing time increases; ground speed increases.`,
        String.raw`Crossing time stays the same; ground speed increases.`,
        String.raw`Crossing time decreases; ground speed stays the same.`,
        String.raw`Crossing time stays the same; ground speed stays the same.`,
      ],
      correctIndex: 1,
      distractorDiagnostics: {
        0: 'Even though the diagonal path through the water is longer, the cross-river velocity component v_S/W is unchanged, so t_cross = W / v_S/W does not change.',
        2: 'Increasing current increases the downstream component of ground velocity, so resultant ground speed sqrt(v_S/W^2 + v_W/G^2) increases.',
        3: 'Ground speed is the vector magnitude sqrt(v_S/W^2 + v_W/G^2), which increases when v_W/G doubles.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$\vec{v}_{S/W} \perp \vec{v}_{W/G},\quad v_{W/G}' = 2v_{W/G}$`,
        },
        {
          label: 'Formula',
          math: String.raw`$t_{\text{cross}} = \frac{W}{v_{S/W}}, \quad |\vec{v}_{S/G}| = \sqrt{v_{S/W}^2 + v_{W/G}^2}$`,
        },
        {
          label: 'Analysis',
          math: String.raw`$W \text{ and } v_{S/W} \text{ are unchanged} \implies t_{\text{cross}} \text{ unchanged}; \quad v_{W/G}\uparrow \implies |\vec{v}_{S/G}|\uparrow$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$\text{Crossing time stays the same; ground speed increases.}$`,
        },
      ],
      canvasRef: '188540 scoring_guide_relative_motion_river_frq.pdf',
    },
    {
      id: 'u2-q3',
      subtopicId: 'u2-st2',
      type: 'numerical',
      prompt: String.raw`A ball is launched from level ground with speed $v_0 = 8.0\text{ m/s}$ at an angle of $60^\circ$ above the horizontal. What maximum height $H$ above the ground does the ball reach? (Use $g = 9.8\text{ m/s}^2$.)`,
      correctValue: 2.45,
      unit: 'm',
      tolerancePercent: 3,
      numericalDiagnostics: {
        tooHigh:
          'Make sure you used only the vertical component vy0 = 8.0 * sin(60 deg) = 6.93 m/s, not the full 8.0 m/s speed, and divided by 2g.',
        tooLow:
          'Check that you squared vy0 before dividing by 2g, and used sin(60 deg) rather than cos(60 deg).',
        signOrMagnitude: 'Maximum height above launch level is positive.',
        defaultError:
          'Compute vy0 = 8.0 * sin(60 deg) = 6.93 m/s, then H = vy0^2 / (2 * 9.8).',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$v_0 = 8.0\text{ m/s},\quad \theta = 60^\circ,\quad v_y(\text{apex}) = 0,\quad g = 9.8\text{ m/s}^2$`,
        },
        {
          label: 'Formula',
          math: String.raw`$v_{y0} = v_0\sin\theta, \quad H = \frac{v_{y0}^2}{2g}$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$v_{y0} = 8.0\sin 60^\circ = 6.93\text{ m/s} \implies H = \frac{(6.93)^2}{2(9.8)} = \frac{48.0}{19.6}$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$H \approx 2.45\text{ m}$`,
        },
      ],
      canvasRef: 'AP Classroom R1 Q1',
    },
    {
      id: 'u2-q4',
      subtopicId: 'u2-st2',
      type: 'multiple-choice',
      prompt: String.raw`A projectile is launched from level ground at an angle of $40^\circ$ above the horizontal and lands back on level ground at time $T$. Which pair of graphs correctly represents its horizontal velocity $v_x(t)$ and vertical velocity $v_y(t)$?`,
      choices: [
        String.raw`$v_x(t)$ is a positive constant horizontal line; $v_y(t)$ is a straight line with negative slope $-g$ crossing zero at $t = T/2$.`,
        String.raw`$v_x(t)$ is zero everywhere; $v_y(t)$ is a parabola opening downward.`,
        String.raw`$v_x(t)$ increases linearly with time; $v_y(t)$ is a negative constant horizontal line.`,
        String.raw`$v_x(t)$ is a positive constant horizontal line; $v_y(t)$ is a V-shaped graph that bounces off zero at $t = T/2$.`,
      ],
      correctIndex: 0,
      distractorDiagnostics: {
        1: 'For an angled launch, vx is non-zero and constant, and vy(t) is linear (not parabolic) because acceleration ay = -g is constant.',
        2: 'Horizontal acceleration is zero (so vx does not increase), and vertical acceleration is -g (so vy decreases linearly rather than staying constant).',
        3: 'Speed |vy| has a V-shape, but signed vertical velocity vy(t) continues smoothly into negative values after the apex.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$a_x = 0,\quad a_y = -g,\quad v_{x0} > 0,\quad v_{y0} > 0$`,
        },
        {
          label: 'Formula',
          math: String.raw`$v_x(t) = v_0\cos\theta_0, \quad v_y(t) = v_0\sin\theta_0 - gt$`,
        },
        {
          label: 'Analysis',
          math: String.raw`$v_x(t) = \text{const} > 0; \quad v_y(t) \text{ has slope } -g \text{ and crosses } 0 \text{ at } t = T/2$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$v_x(t) \text{ constant positive};\; v_y(t) \text{ linear with slope } -g \text{ crossing } 0 \text{ at } T/2.$`,
        },
      ],
      canvasRef: 'AP Classroom R1 Q7',
    },
    {
      id: 'u2-q5',
      subtopicId: 'u2-st2',
      type: 'multiple-choice',
      prompt: String.raw`A soccer ball is kicked at $35^\circ$ above level ground. Which description accurately matches the graph of the ball's total speed $v(t) = \sqrt{v_x^2 + v_y(t)^2}$ from launch ($t = 0$) to landing ($t = T$)?`,
      lab: {
        mode: 'projectile-lab',
        title: 'Projectile Speed Curve Explorer',
        caption: 'Watch vx and vy combine along the arc—notice speed never reaches zero at the apex.',
        defaults: {
          v0: 20,
          theta: 35,
          y0: 0,
          g: 9.8,
        },
      },
      choices: [
        String.raw`Speed drops linearly to $0$ at $t = T/2$ and then rises linearly back to $v_0$.`,
        String.raw`Speed decreases smoothly to a non-zero minimum $v_0\cos 35^\circ$ at $t = T/2$, then increases symmetrically back to $v_0$.`,
        String.raw`Speed remains constant at $v_0$ throughout the entire flight.`,
        String.raw`Speed increases to a maximum at $t = T/2$ and then decreases back to $v_0$.`,
      ],
      correctIndex: 1,
      distractorDiagnostics: {
        0: 'Speed is sqrt(vx^2 + vy^2), not |vy|. At the apex vy = 0, but vx = v0 cos(35 deg) is still non-zero, and the curve is rounded rather than sharp V-shaped.',
        2: 'Gravity changes the vertical velocity component vy(t), so total speed decreases on the way up and increases on the way down.',
        3: 'Speed is minimum (not maximum) at the highest point of the trajectory.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$\theta_0 = 35^\circ,\quad v_x = v_0\cos 35^\circ \neq 0$`,
        },
        {
          label: 'Formula',
          math: String.raw`$v(t) = \sqrt{v_x^2 + (v_{y0} - gt)^2}$`,
        },
        {
          label: 'Analysis',
          math: String.raw`$\text{At } t = T/2:\; v_y = 0 \implies v_{\min} = v_x = v_0\cos 35^\circ > 0$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$\text{Smooth U-shaped curve with non-zero minimum } v_0\cos 35^\circ \text{ at } t = T/2.$`,
        },
      ],
      canvasRef: 'AP Classroom R3 Q12',
    },
    {
      id: 'u2-q6',
      subtopicId: 'u2-st2',
      type: 'multiple-choice',
      prompt: String.raw`Two identical balls are launched from level ground at the same speed $v_0 = 50\text{ m/s}$: Ball 1 at $60^\circ$ and Ball 2 at $30^\circ$ above the horizontal. Which ball stays in the air longer, and why?`,
      choices: [
        String.raw`Ball 2 ($30^\circ$), because it has a larger horizontal velocity $v_x$.`,
        String.raw`Both stay in the air for the exact same time because they have the same range.`,
        String.raw`Ball 1 ($60^\circ$), because it has a larger initial vertical velocity $v_{y0} = v_0\sin\theta$.`,
        String.raw`Both stay in the air for the same time because they have the same initial speed $50\text{ m/s}$.`,
      ],
      correctIndex: 2,
      distractorDiagnostics: {
        0: 'Horizontal velocity vx determines horizontal distance per second, not flight time. Flight time depends only on vertical motion.',
        1: 'Complementary angles (60 deg and 30 deg) share the same horizontal range R, NOT the same flight time T.',
        3: 'Total speed is shared, but flight time T = 2*v0*sin(theta)/g depends on the vertical component v0*sin(theta).',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$v_0 = 50\text{ m/s},\quad \theta_1 = 60^\circ,\quad \theta_2 = 30^\circ$`,
        },
        {
          label: 'Formula',
          math: String.raw`$T = \frac{2v_0\sin\theta}{g}$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$\sin 60^\circ \approx 0.866 > \sin 30^\circ = 0.500 \implies T_1 > T_2$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$\text{Ball 1 } (60^\circ) \text{ stays in the air longer due to larger } v_{y0}.$`,
        },
      ],
      canvasRef: 'AP Classroom R1 Q15',
    },
    {
      id: 'u2-q7',
      subtopicId: 'u2-st3',
      type: 'numerical',
      prompt: String.raw`A marble rolls horizontally off the edge of a $10.0\text{ m}$-high flat roof and lands on level ground $3.0\text{ m}$ horizontally from the base of the building. What was the marble's horizontal launch speed $v_{0x}$? (Use $g = 9.8\text{ m/s}^2$.)`,
      lab: {
        mode: 'projectile-lab',
        title: 'Horizontal Roof Launch Verification',
        caption: 'Set y0 = 10 m and theta = 0 deg, then test the launch speed that gives x = 3.0 m.',
        defaults: {
          v0: 2.1,
          theta: 0,
          y0: 10,
          g: 9.8,
        },
      },
      correctValue: 2.1,
      unit: 'm/s',
      tolerancePercent: 2,
      numericalDiagnostics: {
        tooHigh:
          'Check that you used t = sqrt(2h/g) = sqrt(20/9.8) = 1.43 s, not t = h/g.',
        tooLow:
          '1.43 s is the fall time. Divide horizontal distance (3.0 m) by t = 1.43 s to get v0x.',
        signOrMagnitude: 'Launch speed is positive.',
        defaultError:
          'Find fall time t = sqrt(2 * 10.0 / 9.8) = 1.429 s, then compute v0x = x / t = 3.0 / 1.429.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$h = 10.0\text{ m},\quad x = 3.0\text{ m},\quad v_{y0} = 0,\quad g = 9.8\text{ m/s}^2$`,
        },
        {
          label: 'Formula',
          math: String.raw`$t = \sqrt{\frac{2h}{g}}, \quad v_{0x} = \frac{x}{t}$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$t = \sqrt{\frac{2(10.0)}{9.8}} = 1.429\text{ s} \implies v_{0x} = \frac{3.0}{1.429}$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$v_{0x} = 2.1\text{ m/s}$`,
        },
      ],
      canvasRef: 'AP Classroom R3 Q4',
    },
    {
      id: 'u2-q8',
      subtopicId: 'u2-st3',
      type: 'numerical',
      prompt: String.raw`A projectile is launched from the top of a $10.0\text{ m}$-tall cliff at $15.0\text{ m/s}$ and $30^\circ$ above the horizontal. How far horizontally from the base of the cliff does it land on the ground below? (Use $g = 9.8\text{ m/s}^2$.)`,
      correctValue: 31.0,
      unit: 'm',
      tolerancePercent: 2,
      numericalDiagnostics: {
        tooHigh:
          'Check the quadratic signs: y - y0 = -10.0 m gives 4.9 t^2 - 7.5 t - 10.0 = 0, so t = 2.39 s.',
        tooLow:
          'You may have used the level-ground range formula R = v0^2 sin(2 theta)/g (which gives 19.9 m) instead of accounting for the extra fall time off the 10 m cliff.',
        signOrMagnitude: 'Horizontal range is positive.',
        defaultError:
          'Solve 4.9 t^2 - 7.5 t - 10 = 0 for t = 2.386 s, then multiply by vx = 15 cos(30 deg) = 12.99 m/s.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$v_0 = 15.0\text{ m/s},\quad \theta = 30^\circ,\quad y - y_0 = -10.0\text{ m}$`,
        },
        {
          label: 'Formula',
          math: String.raw`$v_x = v_0\cos\theta,\quad v_{y0} = v_0\sin\theta,\quad 4.9t^2 - v_{y0}t + (y - y_0) = 0$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$v_x = 12.99\text{ m/s},\; v_{y0} = 7.50\text{ m/s} \implies t = \frac{7.50 + \sqrt{7.50^2 - 19.6(-10.0)}}{9.8} = 2.386\text{ s} \implies x = (12.99)(2.386)$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$x \approx 31.0\text{ m}$`,
        },
      ],
      canvasRef: '190678 Proj2DPPTX Slide 16',
    },
    {
      id: 'u2-q9',
      subtopicId: 'u2-st3',
      type: 'numerical',
      prompt: String.raw`A ball is launched from ground level ($y_0 = 0$) at $20.0\text{ m/s}$ and $60^\circ$ above the horizontal, landing on a higher roof at $y = 10.0\text{ m}$. What is the ball's impact speed when it hits the roof? (Use $g = 9.8\text{ m/s}^2$.)`,
      correctValue: 14.3,
      unit: 'm/s',
      tolerancePercent: 2,
      numericalDiagnostics: {
        tooHigh:
          '20.0 m/s is the launch speed at y = 0; at y = 10.0 m the ball is higher up, so its vertical speed component is smaller.',
        tooLow:
          '10.0 m/s is only vx and 10.2 m/s is only |vy|. Combine both perpendicular components: v = sqrt(vx^2 + vy^2).',
        signOrMagnitude: 'Speed is the positive magnitude of velocity.',
        defaultError:
          'Compute vx = 20 cos(60) = 10.0 m/s and vy^2 = (20 sin(60))^2 - 2(9.8)(10.0) = 104, then take sqrt(100 + 104).',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$v_0 = 20.0\text{ m/s},\quad \theta = 60^\circ,\quad \Delta y = +10.0\text{ m}$`,
        },
        {
          label: 'Formula',
          math: String.raw`$v_x = v_0\cos\theta,\quad v_y^2 = v_{y0}^2 - 2g\Delta y,\quad v = \sqrt{v_x^2 + v_y^2}$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$v_x = 10.0\text{ m/s},\quad v_y^2 = (17.32)^2 - 2(9.8)(10.0) = 104\text{ m}^2/\text{s}^2 \implies v = \sqrt{100 + 104} = \sqrt{204}$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$v \approx 14.3\text{ m/s}$`,
        },
      ],
      canvasRef: '190678 Proj2DPPTX Slide 17 & 19',
    },
    {
      id: 'u2-q10',
      subtopicId: 'u2-st4',
      type: 'numerical',
      prompt: String.raw`A launcher is located at $(E_0, N_0) = (20, -10)\text{ m}$ and a target is located at $(E_t, N_t) = (-52, 86)\text{ m}$. What is the $000^\circ\text{--}360^\circ$ azimuth heading (measured clockwise from North) from the launcher to the target?`,
      correctValue: 323.1,
      unit: 'deg',
      tolerancePercent: 1,
      numericalDiagnostics: {
        tooHigh:
          'Check your quadrant: Delta E = -72 m (West) and Delta N = +96 m (North) is in the NW quadrant, so Azimuth = 360 - ref.',
        tooLow:
          '36.9 deg is only the reference angle from North. Because the target is West of North (NW quadrant), subtract from 360 deg.',
        signOrMagnitude: 'Azimuth headings are always between 000 deg and 360 deg.',
        defaultError:
          'Compute Delta E = -72, Delta N = +96, ref = atan(72/96) = 36.9 deg, and convert to NW azimuth: 360 - 36.9.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$(E_0, N_0) = (20, -10)\text{ m},\quad (E_t, N_t) = (-52, 86)\text{ m}$`,
        },
        {
          label: 'Formula',
          math: String.raw`$\text{ref} = \tan^{-1}\!\left(\frac{|\Delta E|}{|\Delta N|}\right), \quad \text{NW Azimuth} = 360^\circ - \text{ref}$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$\Delta E = -72\text{ m (W)},\; \Delta N = +96\text{ m (N)} \implies \text{ref} = \tan^{-1}\!\left(\frac{72}{96}\right) = 36.9^\circ \implies 360^\circ - 36.9^\circ$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$\text{Azimuth} = 323.1^\circ$`,
        },
      ],
      canvasRef: '190678 Quiz2DKey Q10-11',
    },
    {
      id: 'u2-q11',
      subtopicId: 'u2-st4',
      type: 'multiple-choice',
      prompt: String.raw`A launcher with $v_0 = 25.0\text{ m/s}$ aims at a level-ground target $R = 48.0\text{ m}$ away, yielding two valid launch angles: $\theta_{\text{low}} = 24.4^\circ$ and $\theta_{\text{high}} = 65.6^\circ$. A $10.0\text{ m}$-tall wall stands halfway to the target at $x = 24.0\text{ m}$. Which launch angle(s) clear the wall?`,
      lab: {
        mode: 'projectile-lab',
        title: 'Wall-Clearance High vs. Low Shot Check',
        caption: 'Compare the height at x = 24 m for theta = 24.4 deg vs theta = 65.6 deg at v0 = 25 m/s.',
        defaults: {
          v0: 25,
          theta: 65.6,
          y0: 0,
          g: 9.8,
        },
      },
      choices: [
        String.raw`Only $\theta_{\text{low}} = 24.4^\circ$ clears the wall.`,
        String.raw`Only $\theta_{\text{high}} = 65.6^\circ$ clears the wall.`,
        String.raw`Both $\theta_{\text{low}}$ and $\theta_{\text{high}}$ clear the wall.`,
        String.raw`Neither angle clears the wall.`,
      ],
      correctIndex: 1,
      distractorDiagnostics: {
        0: 'Check y at x = 24.0 m for 24.4 deg: t = 24 / (25 cos 24.4) = 1.05 s, giving y = 5.44 m < 10.0 m (hits the wall).',
        2: 'Although both angles hit R = 48.0 m on unobstructed ground, the low trajectory only reaches 5.44 m at the midpoint and strikes the 10.0 m wall.',
        3: 'At 65.6 deg, the ball reaches y = 26.4 m at x = 24.0 m, easily clearing the 10.0 m wall.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$v_0 = 25.0\text{ m/s},\quad x_{\text{wall}} = 24.0\text{ m},\quad h_{\text{wall}} = 10.0\text{ m}$`,
        },
        {
          label: 'Formula',
          math: String.raw`$t = \frac{x_{\text{wall}}}{v_0\cos\theta}, \quad y = (v_0\sin\theta)t - 4.9t^2$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$\theta_{\text{low}}=24.4^\circ:\; t=1.054\text{ s},\; y=5.44\text{ m} < 10\text{ m}; \quad \theta_{\text{high}}=65.6^\circ:\; t=2.323\text{ s},\; y=26.4\text{ m} > 10\text{ m}$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$\text{Only } \theta_{\text{high}} = 65.6^\circ \text{ clears the wall.}$`,
        },
      ],
      canvasRef: '190678 ProjPrac3Key Part B & C',
    },
  ],
  redemptionQuestions: [
    {
      id: 'u2-rq1',
      subtopicId: 'u2-st1',
      type: 'numerical',
      prompt: String.raw`A boat can travel at $5.0\text{ m/s}$ in still water and must cross a river whose current flows East at $3.0\text{ m/s}$. At what angle $\theta$ upstream (West of straight North) should the captain aim the boat so that it travels straight North across the river?`,
      correctValue: 36.9,
      unit: 'deg',
      tolerancePercent: 2,
      numericalDiagnostics: {
        tooHigh:
          'Use sin(theta) = v_river / v_boat = 3.0 / 5.0, not cos(theta) or tan(theta) = 5/3.',
        tooLow:
          'Make sure your calculator is in degrees: arcsin(3.0 / 5.0) = 36.9 deg.',
        signOrMagnitude: 'Report the angle magnitude in degrees upstream of North.',
        defaultError:
          'Cancel the Eastward current with the Westward boat component: 5.0 sin(theta) = 3.0.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$v_{B/W} = 5.0\text{ m/s},\quad v_{W/G} = 3.0\text{ m/s East}$`,
        },
        {
          label: 'Formula',
          math: String.raw`$v_{B/W}\sin\theta = v_{W/G} \implies \theta = \sin^{-1}\!\left(\frac{v_{W/G}}{v_{B/W}}\right)$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$\theta = \sin^{-1}\!\left(\frac{3.0}{5.0}\right) = \sin^{-1}(0.60)$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$\theta = 36.9^\circ \text{ upstream (West of North)}$`,
        },
      ],
      canvasRef: '188540 2D_Relative_Motion_Key.pdf',
    },
    {
      id: 'u2-rq2',
      subtopicId: 'u2-st2',
      type: 'numerical',
      prompt: String.raw`A projectile is launched from level ground at $22.0\text{ m/s}$ and $40^\circ$ above the horizontal. What is its horizontal range $R$? (Use $g = 9.8\text{ m/s}^2$.)`,
      lab: {
        mode: 'projectile-lab',
        title: 'Level-Ground Range Lab',
        caption: 'Verify the range for v0 = 22 m/s and theta = 40 deg.',
        defaults: {
          v0: 22,
          theta: 40,
          y0: 0,
          g: 9.8,
        },
      },
      correctValue: 48.6,
      unit: 'm',
      tolerancePercent: 2,
      numericalDiagnostics: {
        tooHigh:
          'Check that you used sin(2 * 40 deg) = sin(80 deg) = 0.985, and divided by g = 9.8 m/s^2.',
        tooLow:
          'Remember to use sin(2*theta) = sin(80 deg) in R = v0^2 sin(2*theta)/g, not sin(40 deg).',
        signOrMagnitude: 'Horizontal range is positive.',
        defaultError:
          'Compute R = (22.0^2 * sin(80 deg)) / 9.8.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$v_0 = 22.0\text{ m/s},\quad \theta = 40^\circ,\quad g = 9.8\text{ m/s}^2$`,
        },
        {
          label: 'Formula',
          math: String.raw`$R = \frac{v_0^2\sin(2\theta)}{g}$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$R = \frac{(22.0)^2 \sin(80^\circ)}{9.8} = \frac{484(0.9848)}{9.8}$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$R \approx 48.6\text{ m}$`,
        },
      ],
      canvasRef: '190678 Projectile Practice 1',
    },
    {
      id: 'u2-rq3',
      subtopicId: 'u2-st2',
      type: 'multiple-choice',
      prompt: String.raw`A ball kicked at $25^\circ$ above level ground travels a horizontal range $R$. Neglecting air resistance, which other launch angle at the same speed produces the exact same horizontal range $R$?`,
      choices: [
        String.raw`$45^\circ$`,
        String.raw`$50^\circ$`,
        String.raw`$65^\circ$`,
        String.raw`$75^\circ$`,
      ],
      correctIndex: 2,
      distractorDiagnostics: {
        0: '45 deg produces the maximum possible range for a given speed, not the same range as 25 deg.',
        1: '50 deg is double 25 deg, not its complement. Complementary angles sum to 90 deg.',
        3: '25 deg + 75 deg = 100 deg, which is not 90 deg.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$\theta_1 = 25^\circ,\quad v_0 \text{ fixed}$`,
        },
        {
          label: 'Formula',
          math: String.raw`$R = \frac{v_0^2\sin(2\theta)}{g}, \quad \theta_2 = 90^\circ - \theta_1$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$\theta_2 = 90^\circ - 25^\circ = 65^\circ \quad (\sin 130^\circ = \sin 50^\circ)$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$65^\circ$`,
        },
      ],
      canvasRef: '190678 Projectile Practice 1',
    },
    {
      id: 'u2-rq4',
      subtopicId: 'u2-st3',
      type: 'numerical',
      prompt: String.raw`A ball rolls horizontally off a $19.6\text{ m}$-tall roof at $5.0\text{ m/s}$. How far from the base of the building does it hit the ground? (Use $g = 9.8\text{ m/s}^2$.)`,
      lab: {
        mode: 'projectile-lab',
        title: '19.6 m Roof Horizontal Launch',
        caption: 'Set y0 = 19.6 m, v0 = 5 m/s, theta = 0 deg to observe the 2.0 s fall.',
        defaults: {
          v0: 5,
          theta: 0,
          y0: 19.6,
          g: 9.8,
        },
      },
      correctValue: 10.0,
      unit: 'm',
      tolerancePercent: 2,
      numericalDiagnostics: {
        tooHigh:
          'Check fall time: t = sqrt(2 * 19.6 / 9.8) = sqrt(4.0) = 2.0 s.',
        tooLow:
          '2.0 s is the fall time. Multiply by vx = 5.0 m/s to get horizontal distance.',
        signOrMagnitude: 'Horizontal distance is positive.',
        defaultError:
          'Compute t = sqrt(2h / g) = 2.0 s, then x = v0x * t = 5.0 * 2.0.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$h = 19.6\text{ m},\quad v_{0x} = 5.0\text{ m/s},\quad v_{y0} = 0$`,
        },
        {
          label: 'Formula',
          math: String.raw`$t = \sqrt{\frac{2h}{g}}, \quad x = v_{0x}t$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$t = \sqrt{\frac{2(19.6)}{9.8}} = 2.0\text{ s} \implies x = (5.0)(2.0)$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$x = 10.0\text{ m}$`,
        },
      ],
      canvasRef: '188540 Scoring_Guide_-_horizontal_launch_FRQ.pdf',
    },
    {
      id: 'u2-rq5',
      subtopicId: 'u2-st4',
      type: 'numerical',
      prompt: String.raw`What is the minimum launch speed $v_{\min}$ required to hit a level-ground target $R = 100\text{ m}$ away? (Use $g = 9.8\text{ m/s}^2$.)`,
      correctValue: 31.3,
      unit: 'm/s',
      tolerancePercent: 2,
      numericalDiagnostics: {
        tooHigh:
          'Maximum range occurs at theta = 45 deg where sin(2 theta) = 1. Do not use a steeper or shallower angle.',
        tooLow:
          '980 is v_min^2; take the square root of g * R = 9.8 * 100 = 980.',
        signOrMagnitude: 'Speed is positive.',
        defaultError:
          'Set sin(2*theta) = 1 (at 45 deg) in R = v0^2 / g, so v_min = sqrt(g * R) = sqrt(980).',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$R = 100\text{ m},\quad g = 9.8\text{ m/s}^2,\quad \theta_{\text{opt}} = 45^\circ$`,
        },
        {
          label: 'Formula',
          math: String.raw`$R_{\max} = \frac{v_{\min}^2}{g} \implies v_{\min} = \sqrt{gR}$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$v_{\min} = \sqrt{9.8 \times 100} = \sqrt{980}$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$v_{\min} \approx 31.3\text{ m/s}$`,
        },
      ],
      canvasRef: '190678 Projectile Practice 3: Aiming at a Target',
    },
  ],
}

export default unit2
