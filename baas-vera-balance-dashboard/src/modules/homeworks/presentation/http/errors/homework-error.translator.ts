import { HomeworkNotFoundError, EmptyHomeworkUpdateError, HomeworkUpdateConflictError } from '../../../domain/errors/homework.error'
import { RecordNotFoundError } from '../../../../records/domain/errors/record.error'
import { HttpProblem } from '../../../../../shared/http-problem/http-problem.util'
export class HomeworkErrorTranslator {
  static translate(error: unknown, instance: string): never | void {
    if (error instanceof HomeworkNotFoundError || error instanceof RecordNotFoundError) throw HttpProblem.notFound(error.message, instance)
    if (error instanceof EmptyHomeworkUpdateError) throw HttpProblem.badRequest(error.message, instance)
    if (error instanceof HomeworkUpdateConflictError) throw HttpProblem.internal(error.message, instance)
  }
}
