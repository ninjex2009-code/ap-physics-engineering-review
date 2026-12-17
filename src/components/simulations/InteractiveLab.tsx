import type { InteractiveLabConfig } from '../../types/curriculum'
import { KinematicsLab, ProjectileLab, FbdStaticsLab } from './MechanicsLabs'
import { EnergyMomentumLab, FunctionExplorerLab } from './EnergyAndFunctionLabs'

export function InteractiveLab({ config }: { config: InteractiveLabConfig }) {
  switch (config.mode) {
    case 'kinematics-motion':
      return <KinematicsLab config={config} />
    case 'projectile-lab':
      return <ProjectileLab config={config} />
    case 'fbd-statics':
      return <FbdStaticsLab config={config} />
    case 'energy-momentum':
      return <EnergyMomentumLab config={config} />
    case 'function-explorer':
      return <FunctionExplorerLab config={config} />
  }
}
