import { ListHomeworksUseCase } from './application/use-cases/list-homeworks.use-case'
import { ListHomeworksAdapter } from './infrastructure/adapters/list-homeworks.adapter'
import { CreateHomeworkUseCase } from './application/use-cases/create-homework.use-case'
import { CreateHomeworkAdapter } from './infrastructure/adapters/create-homework.adapter'
import { UpdateHomeworkUseCase } from './application/use-cases/update-homework.use-case'
import { UpdateHomeworkAdapter } from './infrastructure/adapters/update-homework.adapter'

export const listHomeworks = new ListHomeworksUseCase(new ListHomeworksAdapter())
export const createHomework = new CreateHomeworkUseCase(new CreateHomeworkAdapter())
export const updateHomework = new UpdateHomeworkUseCase(new UpdateHomeworkAdapter())
