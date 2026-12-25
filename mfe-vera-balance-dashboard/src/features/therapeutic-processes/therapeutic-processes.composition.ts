import { ListProcessesUseCase } from './application/use-cases/list-processes.use-case'
import { ListProcessesAdapter } from './infrastructure/adapters/list-processes.adapter'
import { GetProcessUseCase } from './application/use-cases/get-process.use-case'
import { GetProcessAdapter } from './infrastructure/adapters/get-process.adapter'
import { CreateProcessUseCase } from './application/use-cases/create-process.use-case'
import { CreateProcessAdapter } from './infrastructure/adapters/create-process.adapter'
import { ListTherapyTypesUseCase } from './application/use-cases/list-therapy-types.use-case'
import { ListTherapyTypesAdapter } from './infrastructure/adapters/list-therapy-types.adapter'

export const listProcesses = new ListProcessesUseCase(new ListProcessesAdapter())
export const getProcess = new GetProcessUseCase(new GetProcessAdapter())
export const createProcess = new CreateProcessUseCase(new CreateProcessAdapter())
export const listTherapyTypes = new ListTherapyTypesUseCase(new ListTherapyTypesAdapter())
