import { ListProcessesUseCase } from './application/use-cases/list-processes.use-case'
import { ListProcessesAdapter } from './infrastructure/adapters/list-processes.adapter'
import { GetProcessUseCase } from './application/use-cases/get-process.use-case'
import { GetProcessAdapter } from './infrastructure/adapters/get-process.adapter'
import { CreateProcessUseCase } from './application/use-cases/create-process.use-case'
import { CreateProcessAdapter } from './infrastructure/adapters/create-process.adapter'
import { ListTherapyTypesUseCase } from './application/use-cases/list-therapy-types.use-case'
import { ListTherapyTypesAdapter } from './infrastructure/adapters/list-therapy-types.adapter'
import { UpdateProcessUseCase } from './application/use-cases/update-process.use-case'
import { UpdateProcessStatusUseCase } from './application/use-cases/update-process-status.use-case'
import { UpdateProcessAdapter } from './infrastructure/adapters/update-process.adapter'
import { UpdateProcessStatusAdapter } from './infrastructure/adapters/update-process-status.adapter'

export const listProcesses = new ListProcessesUseCase(new ListProcessesAdapter())
export const getProcess = new GetProcessUseCase(new GetProcessAdapter())
export const createProcess = new CreateProcessUseCase(new CreateProcessAdapter())
export const listTherapyTypes = new ListTherapyTypesUseCase(new ListTherapyTypesAdapter())
export const updateProcess = new UpdateProcessUseCase(new UpdateProcessAdapter())
export const updateProcessStatus = new UpdateProcessStatusUseCase(new UpdateProcessStatusAdapter())
