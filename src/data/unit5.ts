import type { UnitData } from '../types/curriculum'

export const unit5: UnitData = {
  id: 'unit-5',
  number: 5,
  title: 'Work, Energy, Momentum & Rotational Dynamics',
  subtitle:
    'Work from F-x areas, Work-Energy Theorem, mechanical energy conservation, 1D collisions/impulse & rotational kinematics',
  estimatedMinutes: 22,
  canvasSources: [
    '188540: Work_Power_Energy_Notes.pptx.pdf (33 slides)',
    '188540: WS-_Work_WB_4.A_-1.pdf',
    '188540: LecEx-_Work-Energy_vs_Dynamics-Kinematics-1.pdf',
    'AP Classroom: R1 Q3, Q6, Q10, Q13, Q14, Q19; R2 Q12; R3 Q2, Q8, Q11',
  ],
  subtopics: [
    {
      id: 'u5-st1',
      title: String.raw`Work ($W = Fd\cos\theta$), $F$-$x$ Graph Area & Power`,
      canvasReferences: [
        '188540: Work_Power_Energy_Notes.pptx.pdf',
        '188540: WS-_Work_WB_4.A_-1.pdf',
        'AP Classroom: R1 Q6, Q10; R3 Q2, Q11',
      ],
      keyFormulas: [
        String.raw`$W = F d \cos\theta = \int F_x\,dx$`,
        String.raw`$P = \frac{W}{\Delta t} = F v \cos\theta$`,
      ],
      selfStudyNote:
        'A force perpendicular to motion (such as centripetal force or the normal force on a flat floor) does ZERO work and keeps kinetic energy constant. The signed area under an F(x) graph equals the work done.',
    },
    {
      id: 'u5-st2',
      title: 'Work-Energy Theorem & Mechanical Energy Conservation',
      canvasReferences: [
        '188540: LecEx-_Work-Energy_vs_Dynamics-Kinematics-1.pdf',
        'AP Classroom: R1 Q13; R2 Q12',
      ],
      keyFormulas: [
        String.raw`$W_{\text{net}} = \Delta K = \frac{1}{2}m v_f^2 - \frac{1}{2}m v_i^2$`,
        String.raw`$K_i + U_i + W_{\text{nc}} = K_f + U_f$`,
      ],
      selfStudyNote: String.raw`Net work is positive whenever SPEED increases (regardless of velocity sign), zero when speed is unchanged, and negative when speed decreases. Stopping distance on a rough surface scales with $v_0^2$ and is independent of mass.`,
    },
    {
      id: 'u5-st3',
      title: '1D Collisions, Impulse & Momentum Conservation',
      canvasReferences: [
        'AP Classroom: R1 Q14; R3 Q8',
        '188540: Force_vs_Time_graph_FRQ_key.pdf',
      ],
      keyFormulas: [
        String.raw`$\vec{p} = m\vec{v}$`,
        String.raw`$\vec{J} = \vec{F}_{\text{avg}}\Delta t = \Delta \vec{p}$`,
        String.raw`$m_1 v_{1i} + m_2 v_{2i} = m_1 v_{1f} + m_2 v_{2f}$`,
      ],
      selfStudyNote: String.raw`Momentum is ALWAYS conserved in isolated collisions (even inelastic ones where kinetic energy is converted to thermal energy or deformation). The area under an $F(t)$ graph equals the impulse $\Delta p$.`,
    },
    {
      id: 'u5-st4',
      title: 'Rotational Kinematics & Rolling Without Slipping',
      canvasReferences: ['AP Classroom: R1 Q3, Q19'],
      keyFormulas: [
        String.raw`$\omega^2 = \omega_0^2 + 2\alpha\Delta\theta$`,
        String.raw`$\Delta\theta = 2\pi\text{ rad}$ per revolution`,
        String.raw`$\tau = r F_\perp = I\alpha$`,
      ],
      selfStudyNote:
        'For a disk rolling without slipping down an incline, static friction points UP the incline to provide the torque that spins the disk faster as it descends.',
    },
  ],
  reviewCards: [
    {
      id: 'u5-rc1',
      subtopicId: 'u5-st1',
      title: String.raw`Work, $F$-$x$ Area & Zero-Work Perpendicular Forces`,
      intuition: String.raw`Only the force component parallel to displacement does work. The area under an $F(x)$ graph equals work; if $\vec{F}$ is perpendicular to $\vec{v}$ (as in uniform circular motion), $W = 0$ and kinetic energy stays constant.`,
      keyPoints: [
        String.raw`Mechanical work $W = F d \cos\theta$ transfers energy into or out of a system: parallel forces ($\theta = 0^\circ$) do positive work, opposing forces ($\theta = 180^\circ$) do negative work, and perpendicular forces ($\theta = 90^\circ$) do zero work.`,
        String.raw`When a force varies with position, compute work as the signed area under the $F(x)$ graph; for a spring ($F = kx$), the triangular area gives $W = \frac{1}{2}kx^2$.`,
        String.raw`Power $P = \frac{W}{\Delta t} = F v \cos\theta$ measures how fast work is done—pushing at constant velocity against friction requires $P = F_{\text{app}} v$.`,
      ],
      whenToUse:
        String.raw`Use this whenever a problem gives a force over a displacement, an $F(x)$ graph, or asks for power $P$ at a given speed.`,
      examTrap:
        String.raw`Don't assign nonzero work to centripetal force or normal force on a flat surface—any force perpendicular to instantaneous velocity $\vec{v}$ does zero work.`,
      featuredEquation: String.raw`$$W = F d \cos\theta = \text{Area}_{F\text{-}x}$$`,
      symbols: [
        {
          symbol: String.raw`$\theta$`,
          meaning: String.raw`Angle between $\vec{F}$ and displacement $\vec{d}$`,
          unit: 'deg',
        },
        {
          symbol: String.raw`$W$`,
          meaning: 'Mechanical work transferred by force',
          unit: 'J',
        },
      ],
      lab: {
        mode: 'function-explorer',
        title: 'Linear Force-Position Work Area',
        caption: 'Adjust slope and intercept to see how the area under F(x) accumulates work.',
        preset: 'linear-fit',
        xLabel: 'x',
        xUnit: 'm',
        yLabel: 'F',
        yUnit: 'N',
        defaults: {
          paramA: 4,
          paramB: 2,
          operatingX: 2,
          xMin: 0,
          xMax: 4,
        },
      },
      quickCheck: {
        prompt: String.raw`An object moves at constant speed $v$ under a nonzero net force $F$. When does kinetic energy $K$ remain constant?`,
        answer: String.raw`When $\vec{F}$ is perpendicular to $\vec{v}$.`,
        explanation: String.raw`$\cos(90^\circ) = 0$, so $W_{\text{net}} = 0$ and $\Delta K = 0$.`,
      },
    },
    {
      id: 'u5-rc2',
      subtopicId: 'u5-st2',
      title: 'Work-Energy Theorem & Sign of Net Work',
      intuition: String.raw`$W_{\text{net}}$ equals $\Delta K = \frac{1}{2}m(v_f^2 - v_i^2)$, which depends on SPEED squared rather than velocity direction. If an object slows to $0$ and reverses to $-v_i$, net work is zero.`,
      keyPoints: [
        String.raw`The Work-Energy Theorem states $W_{\text{net}} = \Delta K = \frac{1}{2}mv_f^2 - \frac{1}{2}mv_i^2$, where $W_{\text{net}}$ sums the work of ALL forces acting on the object.`,
        String.raw`Kinetic energy is a scalar proportional to speed squared ($v^2$), so reversing direction from $+v$ to $-v$ produces $\Delta K = 0$ and $W_{\text{net}} = 0$.`,
        String.raw`Net work is positive whenever speed increases (even from $-4\text{ m/s}$ to $-8\text{ m/s}$), negative whenever speed decreases, and zero at constant speed.`,
      ],
      whenToUse:
        'Use this when you need to relate net force and displacement directly to a change in speed without needing time $t$.',
      examTrap:
        String.raw`Don't plug signed velocities into $W_{\text{net}}$ thinking $-8\text{ m/s}$ has less kinetic energy than $-4\text{ m/s}$—because $K = \frac{1}{2}mv^2$, speed (not velocity sign) sets $K$.`,
      featuredEquation: String.raw`$$W_{\text{net}} = \frac{1}{2}m v_f^2 - \frac{1}{2}m v_i^2$$`,
      symbols: [
        {
          symbol: String.raw`$W_{\text{net}}$`,
          meaning: 'Total work done by all forces',
          unit: 'J',
        },
        {
          symbol: String.raw`$K$`,
          meaning: 'Translational kinetic energy',
          unit: 'J',
        },
      ],
      lab: {
        mode: 'energy-momentum',
        title: 'Work-Energy Bar Chart Lab',
        caption: 'Vary external work and speed to track how net work changes kinetic energy.',
        variant: 'energy-bars',
        defaults: {
          mass: 2,
          height: 0,
          speed: 4,
          springK: 0,
          compression: 0,
          wExt: 12,
        },
      },
      quickCheck: {
        prompt: String.raw`On a $v(t)$ graph, velocity changes from $-4\text{ m/s}$ to $-8\text{ m/s}$. Is $W_{\text{net}}$ positive, negative, or zero?`,
        answer: 'Positive.',
        explanation: String.raw`Speed increased from $4\text{ m/s}$ to $8\text{ m/s}$, so $\Delta K > 0$ and $W_{\text{net}} > 0$.`,
      },
    },
    {
      id: 'u5-rc3',
      subtopicId: 'u5-st2',
      title: 'Energy Conservation vs. Friction Stopping Distance',
      intuition: String.raw`With gravity, springs, and friction, track initial $K + U_g + U_s$ plus negative friction work ($-\mu_k mg D$) to reach final energy. Friction stopping distance scales with $v_0^2$.`,
      keyPoints: [
        String.raw`Choose your system first: in a block-Earth-spring system, gravity ($U_g = mgh$) and springs ($U_s = \frac{1}{2}kx^2$) are internal conservative energies, while friction dissipates mechanical energy via $W_{\text{nc}} = -f_k D$.`,
        String.raw`In multi-block pulley systems, internal tension does zero net work on the 2-block system (positive work on one block cancels negative work on the other), so only external gravity and friction change total $K$.`,
        String.raw`For rough-surface braking, $\frac{1}{2}mv_0^2 = \mu_k mg D$ gives $D = \frac{v_0^2}{2\mu_k g}$—doubling speed quadruples stopping distance regardless of mass.`,
      ],
      whenToUse:
        'Use this for roller coasters, springs, pendulums, and rough-patch braking where height, compression, and speed trade off.',
      examTrap:
        String.raw`Don't forget to include $-\mu_k mg\cos\theta \cdot D$ when sliding on a rough incline, and don't double-count gravity as both $mgh$ and $W_g$.`,
      featuredEquation: String.raw`$$\frac{1}{2}m v_0^2 - \mu_k m g D = 0 \implies D = \frac{v_0^2}{2\mu_k g}$$`,
      symbols: [
        {
          symbol: String.raw`$D$`,
          meaning: 'Stopping distance on rough patch',
          unit: 'm',
        },
        {
          symbol: String.raw`$\mu_k$`,
          meaning: 'Coefficient of kinetic friction',
          unit: 'dimensionless',
        },
      ],
      lab: {
        mode: 'energy-momentum',
        title: 'Potential, Kinetic & Spring Energy Lab',
        caption: 'Explore gravitational, spring, and thermal energy dissipation together.',
        variant: 'energy-bars',
        defaults: {
          mass: 2,
          height: 3,
          speed: 0,
          springK: 100,
          compression: 0.4,
          wExt: -10,
        },
      },
      quickCheck: {
        prompt: 'A block on a frictionless table is pulled by an identical hanging block. Which force does positive work on the 2-block system?',
        answer: 'Gravity on the hanging block.',
        explanation: 'Tension is an internal force within the 2-block system and its net work cancels out.',
      },
    },
    {
      id: 'u5-rc4',
      subtopicId: 'u5-st3',
      title: '1D Collisions & Momentum Conservation',
      intuition: String.raw`In any collision with zero net external impulse, total momentum $m_1 v_1 + m_2 v_2$ is conserved. Only elastic collisions also conserve mechanical kinetic energy.`,
      keyPoints: [
        String.raw`Linear momentum $\vec{p} = m\vec{v}$ is a vector (signs matter!) and is conserved in EVERY isolated collision—elastic, inelastic, or explosive.`,
        String.raw`In a completely inelastic collision (objects stick together), $v_f = \frac{m_1 v_{1i} + m_2 v_{2i}}{m_1 + m_2}$, and the maximum possible kinetic energy is converted to heat and deformation.`,
        String.raw`Only elastic collisions conserve both momentum AND kinetic energy ($\sum K_i = \sum K_f$); bouncing apart does not automatically mean elastic unless $K$ is stated to be conserved.`,
      ],
      whenToUse:
        'Use this whenever two carts, balls, or blocks collide, stick together, or push apart in an explosion.',
      examTrap:
        String.raw`Never drop the minus sign on opposite-direction velocities in $m_1 v_{1i} + m_2 v_{2i}$, and never assume kinetic energy is conserved in an inelastic collision.`,
      featuredEquation: String.raw`$$m_1 v_{1i} + m_2 v_{2i} = m_1 v_{1f} + m_2 v_{2f}$$`,
      symbols: [
        {
          symbol: String.raw`$p$`,
          meaning: String.raw`Linear momentum $mv$`,
          unit: String.raw`$\text{kg}\cdot\text{m/s}$`,
        },
      ],
      lab: {
        mode: 'energy-momentum',
        title: '1D Collision & Impulse Explorer',
        caption: 'Compare elastic and completely inelastic collisions with momentum conservation.',
        variant: 'collision-impulse',
        defaults: {
          m1: 2,
          v1: 3,
          m2: 1,
          v2: 0,
          restitution: 0,
        },
      },
      quickCheck: {
        prompt: String.raw`A $2\text{ kg}$ block at $3\text{ m/s}$ collides and sticks to a $1\text{ kg}$ block at rest. Find their combined speed.`,
        answer: String.raw`$2.0\text{ m/s}$.`,
        explanation: String.raw`$v_f = \frac{(2)(3) + (1)(0)}{2 + 1} = \frac{6}{3} = 2.0\text{ m/s}$.`,
      },
    },
    {
      id: 'u5-rc5',
      subtopicId: 'u5-st3',
      title: String.raw`Impulse-Momentum Theorem & $F(t)$ Area`,
      intuition: String.raw`Impulse equals the area under a Force vs. Time graph and directly equals the object's change in momentum $\Delta p$.`,
      keyPoints: [
        String.raw`Impulse $\vec{J} = \vec{F}_{\text{avg}}\Delta t = \Delta \vec{p} = m(\vec{v}_f - \vec{v}_i)$ equals the signed area under a Force-vs-Time graph.`,
        String.raw`Crumple zones and airbags deliver the same $\Delta p$ over a longer collision time $\Delta t$, dramatically reducing peak impact force $F_{\text{avg}} = \Delta p / \Delta t$.`,
        String.raw`During any collision between two objects, Newton's 3rd Law guarantees they receive equal-magnitude, opposite-direction impulses ($J_{1\text{ on }2} = -J_{2\text{ on }1}$), regardless of their masses.`,
      ],
      whenToUse:
        String.raw`Use this when given a Force-vs-Time graph $F(t)$, collision duration $\Delta t$, or asked to compare momentum changes between colliding carts.`,
      examTrap:
        String.raw`Don't think the lighter cart receives a larger impulse in a collision—both carts experience equal impulse magnitude; the lighter cart just has a larger velocity change $\Delta v = J/m$.`,
      featuredEquation: String.raw`$$J = \text{Area}_{F\text{-}t} = \Delta p = m(v_f - v_i)$$`,
      symbols: [
        {
          symbol: String.raw`$J$`,
          meaning: 'Impulse delivered to system',
          unit: String.raw`$\text{N}\cdot\text{s}$`,
        },
      ],
      lab: {
        mode: 'energy-momentum',
        title: 'Force-Time Impulse Area Lab',
        caption: 'Adjust peak force and duration to connect F(t) area with momentum change.',
        variant: 'collision-impulse',
        defaults: {
          m1: 2,
          v1: 4,
          m2: 2,
          v2: -2,
          restitution: 1,
          impulsePeak: 20,
          impulseDuration: 0.5,
        },
      },
      quickCheck: {
        prompt: 'Two carts of unequal mass collide and bounce elastically. How does the impulse on Cart 1 compare to Cart 2?',
        answer: 'Equal in magnitude, opposite in direction.',
        explanation: String.raw`By Newton's 3rd Law, $\vec{F}_{12}\Delta t = -\vec{F}_{21}\Delta t$.`,
      },
    },
    {
      id: 'u5-rc6',
      subtopicId: 'u5-st4',
      title: 'Rotational Kinematics & Rolling Disk Friction',
      intuition: String.raw`Rotational equations mirror linear ones ($\theta, \omega, \alpha$). For a disk rolling down an incline without slipping, static friction acts up the ramp to generate the torque that increases angular speed.`,
      keyPoints: [
        String.raw`Rotational kinematics mirrors linear Big-4 equations with $\theta \leftrightarrow x$, $\omega \leftrightarrow v$, and $\alpha \leftrightarrow a$; remember $1\text{ revolution} = 2\pi\text{ rad}$.`,
        String.raw`Rolling without slipping links linear and angular motion via $v_{\text{cm}} = \omega R$ and $a_{\text{cm}} = \alpha R$, splitting total kinetic energy into translational ($\frac{1}{2}mv^2$) plus rotational ($\frac{1}{2}I\omega^2$).`,
        String.raw`A solid disk rolling down a ramp needs static friction pointing UP the incline to provide the clockwise torque $\tau = f_s R = I\alpha$ that spins it faster.`,
      ],
      whenToUse:
        'Use this for spinning disks, flywheels, or rolling spheres/cylinders accelerating down a ramp without slipping.',
      examTrap:
        String.raw`Don't plug revolutions directly into $\omega^2 = \omega_0^2 + 2\alpha\Delta\theta$ without converting to radians ($2\pi\text{ rad/rev}$), and remember static friction does zero work when rolling without slipping.`,
      featuredEquation: String.raw`$$\omega^2 = \omega_0^2 + 2\alpha\Delta\theta$$`,
      symbols: [
        {
          symbol: String.raw`$\alpha$`,
          meaning: 'Angular acceleration',
          unit: String.raw`$\text{rad/s}^2$`,
        },
        {
          symbol: String.raw`$\omega$`,
          meaning: 'Angular velocity',
          unit: 'rad/s',
        },
      ],
      lab: {
        mode: 'function-explorer',
        title: 'Rotational omega(t) & Torque Explorer',
        caption: 'Inspect linear angular-velocity growth under constant angular acceleration.',
        preset: 'rotational',
        xLabel: 't',
        xUnit: 's',
        yLabel: 'omega',
        yUnit: 'rad/s',
        defaults: {
          paramA: 3,
          operatingX: 2,
          xMin: 0,
          xMax: 6,
        },
      },
      quickCheck: {
        prompt: String.raw`A disk starts from rest with constant $\alpha$. What is $\omega$ after $1$ complete revolution ($2\pi\text{ rad}$)?`,
        answer: String.raw`$\sqrt{4\pi\alpha} = 2\sqrt{\pi\alpha}$`,
        explanation: String.raw`$\omega^2 = 0 + 2\alpha(2\pi) = 4\pi\alpha$, so $\omega = 2\sqrt{\pi\alpha}$.`,
      },
    },
  ],
  questions: [
    {
      id: 'u5-q1',
      subtopicId: 'u5-st1',
      type: 'multiple-choice',
      prompt: String.raw`A cart is pulled $6.0\text{ m}$ along a straight horizontal track in two separate trials. In Trial 1, a constant horizontal force $F_1 = 4.0\text{ N}$ acts over $0 \le x \le 6.0\text{ m}$. In Trial 2, a horizontal force increases linearly from $0\text{ N}$ at $x = 0$ to $8.0\text{ N}$ at $x = 6.0\text{ m}$. How does the work $W_1$ done in Trial 1 compare to the work $W_2$ done in Trial 2?`,
      lab: {
        mode: 'function-explorer',
        title: 'Compare F(x) Areas',
        preset: 'linear-fit',
        xLabel: 'x',
        xUnit: 'm',
        yLabel: 'F',
        yUnit: 'N',
        defaults: {
          paramA: 1.33,
          paramB: 0,
          operatingX: 6,
          xMin: 0,
          xMax: 6,
        },
      },
      choices: [
        String.raw`$W_1 = W_2$`,
        String.raw`$W_1 > W_2$`,
        String.raw`$W_1 < W_2$`,
        'Cannot be determined without knowing the mass of the cart',
      ],
      correctIndex: 0,
      distractorDiagnostics: {
        1: 'Trial 2 reaches a higher peak force (8 N vs 4 N), but starts at 0 N; compare the full areas under both F(x) graphs rather than initial values.',
        2: 'Looking only at the final force (8 N > 4 N) ignores that Trial 2 averages 4 N over the 6 m displacement.',
        3: 'Work depends only on force and displacement (area under F vs x), not on the object mass.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$\Delta x = 6.0\text{ m},\quad F_1(x) = 4.0\text{ N},\quad F_2(x) = 0 \to 8.0\text{ N}$`,
        },
        {
          label: 'Formula',
          math: String.raw`$W = \int F_x\,dx = \text{Area under } F\text{-}x\text{ graph}$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$W_1 = (4.0\text{ N})(6.0\text{ m}) = 24\text{ J},\quad W_2 = \frac{1}{2}(6.0\text{ m})(8.0\text{ N}) = 24\text{ J}$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$W_1 = W_2 = 24\text{ J}$`,
        },
      ],
      canvasRef: 'AP Classroom R1 Q6',
    },
    {
      id: 'u5-q2',
      subtopicId: 'u5-st1',
      type: 'numerical',
      prompt: String.raw`A $2.0\text{ kg}$ object starts from rest at $x = 0$ on a frictionless horizontal track. A horizontal force acts on it according to $F(x) = 4x + 4$ (in newtons, where $x$ is in meters) from $x = 0$ to $x = 2.0\text{ m}$ (so $F = 4.0\text{ N}$ at $x = 0$ and $F = 12\text{ N}$ at $x = 2.0\text{ m}$). What is the object's speed at $x = 2.0\text{ m}$?`,
      lab: {
        mode: 'function-explorer',
        title: 'F(x) = 4x + 4 Work Explorer',
        preset: 'linear-fit',
        xLabel: 'x',
        xUnit: 'm',
        yLabel: 'F',
        yUnit: 'N',
        defaults: {
          paramA: 4,
          paramB: 4,
          operatingX: 2,
          xMin: 0,
          xMax: 2,
        },
      },
      correctValue: 4.0,
      unit: 'm/s',
      tolerancePercent: 3,
      numericalDiagnostics: {
        tooHigh:
          'Did you use the maximum force (12 N) across the whole 2.0 m, or forget the 1/2 in kinetic energy (1/2 m v^2)?',
        tooLow:
          'Check the trapezoid area under F(x) from 0 to 2.0 m: 0.5*(4 + 12)*(2.0) = 16 J, then solve 0.5*(2.0)*v^2 = 16.',
        signOrMagnitude: 'Speed is a positive scalar; make sure you took the square root of v^2 = 16.',
        defaultError: String.raw`Compute $W = \text{Area}_{F\text{-}x} = 16\text{ J}$, then set $W = \frac{1}{2}mv_f^2$.`,
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$m = 2.0\text{ kg},\quad v_i = 0,\quad F(0) = 4.0\text{ N},\quad F(2.0) = 12\text{ N}$`,
        },
        {
          label: 'Formula',
          math: String.raw`$W_{\text{net}} = \text{Area}_{F\text{-}x} = \frac{1}{2}(F_i + F_f)\Delta x,\quad W_{\text{net}} = \frac{1}{2}mv_f^2$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$W_{\text{net}} = \frac{1}{2}(4.0 + 12)(2.0) = 16\text{ J} \implies 16 = \frac{1}{2}(2.0)v_f^2 \implies v_f^2 = 16$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$v_f = 4.0\text{ m/s}$`,
        },
      ],
      canvasRef: 'AP Classroom R3 Q2',
    },
    {
      id: 'u5-q3',
      subtopicId: 'u5-st1',
      type: 'multiple-choice',
      prompt: String.raw`An object of mass $m$ moves while a single nonzero net force $\vec{F}$ acts on it. Under which condition does the object's kinetic energy $K$ remain constant?`,
      choices: [
        String.raw`When $\vec{F}$ is always perpendicular to the object's velocity $\vec{v}$`,
        String.raw`When $\vec{F}$ has constant magnitude and points in the $+x$-direction`,
        String.raw`When $\vec{F}$ is parallel to $\vec{v}$ and points in the direction of motion`,
        String.raw`When $\vec{F}$ is antiparallel to $\vec{v}$ and slows the object down`,
      ],
      correctIndex: 0,
      distractorDiagnostics: {
        1: 'A constant-direction net force accelerates the object along that axis, changing its speed and kinetic energy.',
        2: 'When F is parallel to v, W_net > 0 and kinetic energy increases.',
        3: 'When F is antiparallel to v, W_net < 0 and kinetic energy decreases.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$\vec{F}_{\text{net}} \neq 0,\quad \Delta K = 0$`,
        },
        {
          label: 'Formula',
          math: String.raw`$P = \frac{dW}{dt} = F v \cos\theta,\quad W_{\text{net}} = \Delta K$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$\theta = 90^\circ \implies \cos(90^\circ) = 0 \implies W_{\text{net}} = 0 \implies \Delta K = 0$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$\vec{F} \perp \vec{v}\text{ at all times (as in uniform circular motion)}$`,
        },
      ],
      canvasRef: 'AP Classroom R1 Q10',
    },
    {
      id: 'u5-q4',
      subtopicId: 'u5-st1',
      type: 'multiple-choice',
      prompt: String.raw`Block A sits on a frictionless horizontal table and is connected by a light string over an ideal pulley to Block B, which hangs vertically. As the two-block system is released from rest and Block B descends, which force does positive net work on the two-block system?`,
      choices: [
        'The gravitational force exerted on Block B',
        'The tension force exerted by the string on Block A',
        'The normal force exerted by the table on Block A',
        'The gravitational force exerted on Block A',
      ],
      correctIndex: 0,
      distractorDiagnostics: {
        1: 'Tension is an internal force for the two-block system: positive work on Block A (+T d) cancels negative work on Block B (-T d).',
        2: 'The normal force on Block A is perpendicular to Block A horizontal displacement, so it does zero work.',
        3: 'Gravity on Block A is perpendicular to Block A horizontal motion, so it does zero work.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$\text{System} = \{\text{Block A} + \text{Block B}\},\quad \text{Block B moves down by }\Delta y$`,
        },
        {
          label: 'Formula',
          math: String.raw`$W_{\text{ext}} = \sum F_{\text{ext}} d \cos\theta$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$W_{T,\text{sys}} = +Td - Td = 0,\quad W_{N,A} = 0,\quad W_{g,A} = 0,\quad W_{g,B} = +m_B g \Delta y > 0$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$\text{Gravitational force on Block B}$`,
        },
      ],
      canvasRef: 'AP Classroom R3 Q11',
    },
    {
      id: 'u5-q5',
      subtopicId: 'u5-st2',
      type: 'multiple-choice',
      prompt: String.raw`A cart moves along a straight track with velocity $v(t)$ over three $2\text{ s}$ intervals: in Interval I ($0$–$2\text{ s}$), $v$ goes from $+4\text{ m/s}$ to $0\text{ m/s}$; in Interval II ($2$–$4\text{ s}$), $v$ goes from $0\text{ m/s}$ to $-4\text{ m/s}$; in Interval III ($4$–$6\text{ s}$), $v$ stays constant at $-4\text{ m/s}$. During which interval is the net work $W_{\text{net}}$ done on the cart positive?`,
      choices: [
        'Interval II only',
        'Interval I only',
        'Both Interval I and Interval II',
        'Interval III only',
      ],
      correctIndex: 0,
      distractorDiagnostics: {
        1: 'In Interval I, speed decreases from 4 m/s to 0, so Delta K < 0 and net work is negative.',
        2: 'Although acceleration is negative in both I and II, speed decreases in I (W_net < 0) and increases in II (W_net > 0).',
        3: 'In Interval III, speed is constant at 4 m/s, so Delta K = 0 and net work is zero.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$\text{I: } v: +4 \to 0,\quad \text{II: } v: 0 \to -4,\quad \text{III: } v: -4 \to -4\text{ m/s}$`,
        },
        {
          label: 'Formula',
          math: String.raw`$W_{\text{net}} = \Delta K = \frac{1}{2}m\left(|v_f|^2 - |v_i|^2\right)$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$W_{\text{I}} < 0,\quad W_{\text{II}} = \frac{1}{2}m(16 - 0) > 0,\quad W_{\text{III}} = 0$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$\text{Interval II only}$`,
        },
      ],
      canvasRef: 'AP Classroom R2 Q12',
    },
    {
      id: 'u5-q6',
      subtopicId: 'u5-st2',
      type: 'multiple-choice',
      prompt: String.raw`A block of mass $m$ slides across a rough horizontal floor with initial speed $v_0$ and comes to rest after sliding a distance $D$. If a second block of mass $2m$ (same material and coefficient of kinetic friction $\mu_k$) enters the same rough floor with initial speed $2v_0$, what is its stopping distance?`,
      lab: {
        mode: 'energy-momentum',
        title: 'Friction Stopping Distance Lab',
        variant: 'energy-bars',
        defaults: {
          mass: 2,
          height: 0,
          speed: 4,
          springK: 0,
          compression: 0,
          wExt: -16,
        },
      },
      choices: [
        String.raw`$4D$`,
        String.raw`$2D$`,
        String.raw`$8D$`,
        String.raw`$D$`,
      ],
      correctIndex: 0,
      distractorDiagnostics: {
        1: 'Stopping distance depends on v0^2, not v0 linearly; doubling speed quadruples stopping distance, and mass cancels out.',
        2: 'Mass cancels out of the work-energy equation (1/2 m v0^2 = mu_k m g D), so doubling m does not multiply D by 2.',
        3: 'Doubling the initial speed quadruples initial kinetic energy per unit mass, increasing stopping distance by 4x.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$m_2 = 2m,\quad v_2 = 2v_0,\quad \mu_{k,2} = \mu_k$`,
        },
        {
          label: 'Formula',
          math: String.raw`$\frac{1}{2}m v_0^2 = \mu_k m g D \implies D = \frac{v_0^2}{2\mu_k g}$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$D_2 = \frac{(2v_0)^2}{2\mu_k g} = 4\left(\frac{v_0^2}{2\mu_k g}\right) = 4D$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$4D$`,
        },
      ],
      canvasRef: 'AP Classroom R1 Q13',
    },
    {
      id: 'u5-q7',
      subtopicId: 'u5-st2',
      type: 'numerical',
      prompt: String.raw`A $2.0\text{ kg}$ block is pushed against a horizontal spring of spring constant $k = 490\text{ N/m}$, compressing it by $0.20\text{ m}$. The block is released from rest and slides along a frictionless track up a curved ramp. Using $g = 9.8\text{ m/s}^2$, what maximum vertical height $h$ does the block reach?`,
      lab: {
        mode: 'energy-momentum',
        title: 'Spring-to-Height Energy Conservation Lab',
        variant: 'energy-bars',
        defaults: {
          mass: 2,
          height: 0,
          speed: 0,
          springK: 490,
          compression: 0.2,
          wExt: 0,
        },
      },
      correctValue: 0.5,
      unit: 'm',
      tolerancePercent: 3,
      numericalDiagnostics: {
        tooHigh: 'Check whether you squared the compression (0.20^2 = 0.04) and divided by mg = 19.6 N.',
        tooLow: 'Make sure you included the 1/2 in U_s = 1/2 k x^2 and did not multiply by an extra factor of 2.',
        signOrMagnitude: 'Vertical height above the release level is positive.',
        defaultError: String.raw`Set $\frac{1}{2}kx^2 = mgh$ and solve for $h$.`,
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$m = 2.0\text{ kg},\quad k = 490\text{ N/m},\quad x = 0.20\text{ m},\quad g = 9.8\text{ m/s}^2$`,
        },
        {
          label: 'Formula',
          math: String.raw`$U_{s,i} = U_{g,f} \implies \frac{1}{2}kx^2 = mgh$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$\frac{1}{2}(490)(0.20)^2 = (2.0)(9.8)h \implies 9.8 = 19.6h$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$h = 0.50\text{ m}$`,
        },
      ],
      canvasRef: '188540 Work_Power_Energy_Notes.pptx.pdf',
    },
    {
      id: 'u5-q8',
      subtopicId: 'u5-st3',
      type: 'numerical',
      prompt: String.raw`A $2.0\text{ kg}$ cart moving at $3.0\text{ m/s}$ collides head-on with a $1.0\text{ kg}$ cart initially at rest on a frictionless track. The two carts stick together after the collision. What is their common final speed?`,
      lab: {
        mode: 'energy-momentum',
        title: 'Completely Inelastic Collision Lab',
        variant: 'collision-impulse',
        defaults: {
          m1: 2,
          v1: 3,
          m2: 1,
          v2: 0,
          restitution: 0,
        },
      },
      correctValue: 2.0,
      unit: 'm/s',
      tolerancePercent: 2,
      numericalDiagnostics: {
        tooHigh: 'Remember to divide total initial momentum (6.0 kg*m/s) by the combined mass (2.0 + 1.0 = 3.0 kg).',
        tooLow: 'Do not conserve kinetic energy here; sticking together is completely inelastic, so conserve momentum only.',
        signOrMagnitude: 'The combined carts move in the initial direction of the 2.0 kg cart (+2.0 m/s).',
        defaultError: String.raw`Apply $m_1 v_{1i} + m_2 v_{2i} = (m_1 + m_2)v_f$.`,
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$m_1 = 2.0\text{ kg},\quad v_{1i} = 3.0\text{ m/s},\quad m_2 = 1.0\text{ kg},\quad v_{2i} = 0$`,
        },
        {
          label: 'Formula',
          math: String.raw`$m_1 v_{1i} + m_2 v_{2i} = (m_1 + m_2)v_f$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$(2.0)(3.0) + (1.0)(0) = (2.0 + 1.0)v_f \implies v_f = \frac{6.0}{3.0}$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$v_f = 2.0\text{ m/s}$`,
        },
      ],
      canvasRef: 'AP Classroom R1 Q14',
    },
    {
      id: 'u5-q9',
      subtopicId: 'u5-st3',
      type: 'multiple-choice',
      prompt: String.raw`Block A of mass $m$ moves to the right with speed $v_0$, and Block B of mass $2m$ moves to the left with the same speed $v_0$ on a frictionless track. They collide head-on and stick together. What is the velocity of the combined system immediately after the collision?`,
      lab: {
        mode: 'energy-momentum',
        title: 'Opposing-Momentum Collision Lab',
        variant: 'collision-impulse',
        defaults: {
          m1: 1,
          v1: 3,
          m2: 2,
          v2: -3,
          restitution: 0,
        },
      },
      choices: [
        String.raw`$\frac{1}{3}v_0$ to the left`,
        String.raw`$\frac{1}{3}v_0$ to the right`,
        String.raw`$\frac{1}{2}v_0$ to the left`,
        String.raw`$0\text{ m/s}$ (both blocks come to rest)`,
      ],
      correctIndex: 0,
      distractorDiagnostics: {
        1: 'Block B has twice the mass at the same speed, so total initial momentum points to the left, not right.',
        2: 'Remember the total combined mass after sticking together is m + 2m = 3m, not 2m.',
        3: 'Equal speeds do not mean equal momenta when masses differ: p_A = +mv0 and p_B = -2mv0.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$m_A = m,\quad v_{Ai} = +v_0,\quad m_B = 2m,\quad v_{Bi} = -v_0$`,
        },
        {
          label: 'Formula',
          math: String.raw`$p_i = m_A v_{Ai} + m_B v_{Bi} = (m_A + m_B)v_f$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$m(+v_0) + 2m(-v_0) = 3m v_f \implies -mv_0 = 3m v_f \implies v_f = -\frac{1}{3}v_0$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$\frac{1}{3}v_0\text{ to the left}$`,
        },
      ],
      canvasRef: 'AP Classroom R3 Q8',
    },
    {
      id: 'u5-q10',
      subtopicId: 'u5-st4',
      type: 'multiple-choice',
      prompt: 'A uniform solid disk rolls without slipping down a rough inclined plane. What is the direction of the static friction force exerted by the ramp on the disk?',
      choices: [
        'Up the incline, parallel to the ramp surface',
        'Down the incline, parallel to the ramp surface',
        'Perpendicular to the ramp surface, away from the incline',
        'Zero, because rolling without slipping involves no sliding',
      ],
      correctIndex: 0,
      distractorDiagnostics: {
        1: 'A friction force pointing down the incline would oppose the forward spin needed for rolling down the ramp.',
        2: 'The normal force acts perpendicular to the ramp; friction always acts parallel to the contact surface.',
        3: 'Without static friction, gravity and the normal force both pass through the center of mass and produce zero torque, so the disk would slide without spinning.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$\text{Solid disk rolling without slipping down incline}$`,
        },
        {
          label: 'Formula',
          math: String.raw`$\tau_{\text{net}} = I\alpha,\quad \tau_s = r f_s$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$\text{To spin faster while rolling down, } \vec{f}_s \text{ at the bottom contact point must point up the incline.}$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$\text{Up the incline, parallel to the ramp surface}$`,
        },
      ],
      canvasRef: 'AP Classroom R1 Q3',
    },
    {
      id: 'u5-q11',
      subtopicId: 'u5-st4',
      type: 'multiple-choice',
      prompt: String.raw`A solid disk starts from rest and rotates with constant angular acceleration $\alpha$. What is its angular speed $\omega$ after completing its first full revolution?`,
      lab: {
        mode: 'function-explorer',
        title: 'Constant Angular Acceleration Explorer',
        preset: 'rotational',
        xLabel: 't',
        xUnit: 's',
        yLabel: 'omega',
        yUnit: 'rad/s',
        defaults: {
          paramA: 2,
          operatingX: 2.5,
          xMin: 0,
          xMax: 5,
        },
      },
      choices: [
        String.raw`$2\sqrt{\pi\alpha}$`,
        String.raw`$\sqrt{2\pi\alpha}$`,
        String.raw`$4\pi\alpha$`,
        String.raw`$2\pi\alpha$`,
      ],
      correctIndex: 0,
      distractorDiagnostics: {
        1: 'One full revolution is 2*pi radians, so 2*alpha*Delta_theta = 2*alpha*(2*pi) = 4*pi*alpha.',
        2: '4*pi*alpha is omega^2, not omega; remember to take the square root.',
        3: 'You forgot the factor of 2 in omega^2 = 2*alpha*Delta_theta and forgot to take the square root.',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$\omega_0 = 0,\quad \Delta\theta = 1\text{ rev} = 2\pi\text{ rad}$`,
        },
        {
          label: 'Formula',
          math: String.raw`$\omega^2 = \omega_0^2 + 2\alpha\Delta\theta$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$\omega^2 = 0 + 2\alpha(2\pi) = 4\pi\alpha \implies \omega = \sqrt{4\pi\alpha} = 2\sqrt{\pi\alpha}$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$\omega = 2\sqrt{\pi\alpha}$`,
        },
      ],
      canvasRef: 'AP Classroom R1 Q19',
    },
  ],
  redemptionQuestions: [
    {
      id: 'u5-rq1',
      subtopicId: 'u5-st1',
      type: 'numerical',
      prompt: String.raw`A student pulls a crate at a constant speed of $2.5\text{ m/s}$ across a level floor by applying a constant tension force of $80\text{ N}$ at an angle of $60^\circ$ above the horizontal. What mechanical power does the student deliver to the crate?`,
      correctValue: 100,
      unit: 'W',
      tolerancePercent: 2,
      numericalDiagnostics: {
        tooHigh: 'Remember to multiply by cos(60 deg) = 0.50 since only the horizontal force component is parallel to velocity.',
        tooLow: 'Check your product: P = F * v * cos(60 deg) = 80 * 2.5 * 0.50.',
        signOrMagnitude: 'Power delivered in the direction of motion is positive.',
        defaultError: String.raw`Use $P = F v \cos\theta$.`,
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$F = 80\text{ N},\quad v = 2.5\text{ m/s},\quad \theta = 60^\circ$`,
        },
        {
          label: 'Formula',
          math: String.raw`$P = F v \cos\theta$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$P = (80\text{ N})(2.5\text{ m/s})\cos(60^\circ) = 200(0.50)$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$P = 100\text{ W}$`,
        },
      ],
      canvasRef: '188540 Work_Power_Energy_Notes.pptx.pdf',
    },
    {
      id: 'u5-rq2',
      subtopicId: 'u5-st2',
      type: 'numerical',
      prompt: String.raw`How much net work is required to accelerate a $4.0\text{ kg}$ cart from $2.0\text{ m/s}$ to $6.0\text{ m/s}$ along a horizontal track?`,
      lab: {
        mode: 'energy-momentum',
        title: 'Work-Energy Theorem Verification Lab',
        variant: 'energy-bars',
        defaults: {
          mass: 4,
          height: 0,
          speed: 2,
          springK: 0,
          compression: 0,
          wExt: 64,
        },
      },
      correctValue: 64,
      unit: 'J',
      tolerancePercent: 2,
      numericalDiagnostics: {
        tooHigh: 'Make sure you included the 1/2 in K = 1/2 m v^2.',
        tooLow: 'Do not use 1/2 m (v_f - v_i)^2! Use 1/2 m (v_f^2 - v_i^2) = 2.0*(36 - 4).',
        signOrMagnitude: 'Speed increased, so net work is positive.',
        defaultError: String.raw`Use $W_{\text{net}} = \frac{1}{2}m(v_f^2 - v_i^2)$.`,
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$m = 4.0\text{ kg},\quad v_i = 2.0\text{ m/s},\quad v_f = 6.0\text{ m/s}$`,
        },
        {
          label: 'Formula',
          math: String.raw`$W_{\text{net}} = \Delta K = \frac{1}{2}m(v_f^2 - v_i^2)$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$W_{\text{net}} = \frac{1}{2}(4.0)(6.0^2 - 2.0^2) = 2.0(36 - 4)$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$W_{\text{net}} = 64\text{ J}$`,
        },
      ],
      canvasRef: '188540 LecEx-_Work-Energy_vs_Dynamics-Kinematics-1.pdf',
    },
    {
      id: 'u5-rq3',
      subtopicId: 'u5-st3',
      type: 'numerical',
      prompt: String.raw`A $2.0\text{ kg}$ cart experiences a net force whose graph vs. time is a triangle with a peak force of $20\text{ N}$ and a total duration of $0.50\text{ s}$. What is the magnitude of the impulse delivered to the cart?`,
      lab: {
        mode: 'energy-momentum',
        title: 'Triangular F(t) Impulse Lab',
        variant: 'collision-impulse',
        defaults: {
          m1: 2,
          v1: 0,
          m2: 2,
          v2: 0,
          restitution: 1,
          impulsePeak: 20,
          impulseDuration: 0.5,
        },
      },
      correctValue: 5.0,
      unit: 'N*s',
      tolerancePercent: 2,
      numericalDiagnostics: {
        tooHigh: 'A triangular F(t) graph has area 1/2 * base * height, not base * height.',
        tooLow: 'Check the triangle area: 0.5 * (0.50 s) * (20 N) = 5.0 N*s.',
        signOrMagnitude: 'Impulse magnitude is positive.',
        defaultError: String.raw`Compute the area of the triangle: $J = \frac{1}{2} F_{\text{peak}} \Delta t$.`,
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$F_{\text{peak}} = 20\text{ N},\quad \Delta t = 0.50\text{ s},\quad m = 2.0\text{ kg}$`,
        },
        {
          label: 'Formula',
          math: String.raw`$J = \text{Area}_{F\text{-}t} = \frac{1}{2}F_{\text{peak}}\Delta t$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$J = \frac{1}{2}(20\text{ N})(0.50\text{ s}) = 5.0\text{ N}\cdot\text{s}\quad (\Delta v = J/m = 2.5\text{ m/s})$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$J = 5.0\text{ N}\cdot\text{s}$`,
        },
      ],
      canvasRef: '188540 Force_vs_Time_graph_FRQ_key.pdf',
    },
    {
      id: 'u5-rq4',
      subtopicId: 'u5-st4',
      type: 'numerical',
      prompt: String.raw`A flywheel starts from rest and accelerates with a constant angular acceleration of $\alpha = 2.0\text{ rad/s}^2$. What is its angular displacement $\Delta\theta$ after $4.0\text{ s}$?`,
      lab: {
        mode: 'function-explorer',
        title: 'Rotational Kinematics Explorer',
        preset: 'rotational',
        xLabel: 't',
        xUnit: 's',
        yLabel: 'omega',
        yUnit: 'rad/s',
        defaults: {
          paramA: 2,
          operatingX: 4,
          xMin: 0,
          xMax: 6,
        },
      },
      correctValue: 16,
      unit: 'rad',
      tolerancePercent: 2,
      numericalDiagnostics: {
        tooHigh: 'Remember the 1/2 in Delta_theta = 1/2 * alpha * t^2.',
        tooLow: 'Be sure to square the time: t^2 = (4.0)^2 = 16 s^2, not 4.0.',
        signOrMagnitude: 'Angular displacement in the direction of acceleration is positive.',
        defaultError: String.raw`Use $\Delta\theta = \omega_0 t + \frac{1}{2}\alpha t^2$.`,
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$\omega_0 = 0,\quad \alpha = 2.0\text{ rad/s}^2,\quad t = 4.0\text{ s}$`,
        },
        {
          label: 'Formula',
          math: String.raw`$\Delta\theta = \omega_0 t + \frac{1}{2}\alpha t^2$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$\Delta\theta = 0 + \frac{1}{2}(2.0\text{ rad/s}^2)(4.0\text{ s})^2 = 1.0(16)$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$\Delta\theta = 16\text{ rad}$`,
        },
      ],
      canvasRef: 'AP Classroom R1 Q19',
    },
    {
      id: 'u5-rq5',
      subtopicId: 'u5-st1',
      type: 'multiple-choice',
      prompt: String.raw`A block of mass $m$ slides down a frictionless ramp of vertical height $h$ inclined at angle $\theta$ above the horizontal. Which pair of expressions correctly gives the work done by gravity $W_g$ and by the normal force $W_N$ during the descent?`,
      choices: [
        String.raw`$W_g = +mgh$ and $W_N = 0$`,
        String.raw`$W_g = +mgh\cos\theta$ and $W_N = -mgh\cos\theta$`,
        String.raw`$W_g = 0$ and $W_N = +mgh$`,
        String.raw`$W_g = -mgh$ and $W_N = 0$`,
      ],
      correctIndex: 0,
      distractorDiagnostics: {
        1: 'The ramp length is L = h/sin(theta), so mg*sin(theta)*L = mgh (independent of theta), and the normal force is perpendicular to motion so W_N = 0.',
        2: 'The normal force is perpendicular to the ramp displacement and does zero work, while gravity does positive work.',
        3: 'Because the block moves downward in the direction of the vertical gravitational force component, gravity does positive work (+mgh).',
      },
      solutionSteps: [
        {
          label: 'Givens',
          math: String.raw`$\Delta y = -h,\quad L = \frac{h}{\sin\theta},\quad \vec{F}_N \perp \Delta\vec{r}$`,
        },
        {
          label: 'Formula',
          math: String.raw`$W_g = (mg\sin\theta)L = mgh,\quad W_N = F_N L \cos(90^\circ)$`,
        },
        {
          label: 'Substitution',
          math: String.raw`$W_g = +mgh,\quad W_N = 0$`,
        },
        {
          label: 'Final Answer',
          math: String.raw`$W_g = +mgh\text{ and }W_N = 0$`,
        },
      ],
      canvasRef: '188540 Work_Power_Energy_Notes.pptx.pdf',
    },
  ],
}

export default unit5
