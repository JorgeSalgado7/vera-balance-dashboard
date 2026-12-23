import { TherapeuticProcessNotFoundError } from '../../../../therapeutic-processes/domain/errors/therapeutic-process.error'
import { EmptyRecordUpdateError, RecordUpdateConflictError } from '../../../domain/errors/record.error'
import { RecordNotFoundError } from '../../../domain/errors/record.error'
import { HttpProblem } from '../../../../../shared/http-problem/http-problem.util'
export class RecordErrorTranslator {
  static translate(error: unknown, instance: string): never | void {
    if (error instanceof RecordNotFoundError || error instanceof TherapeuticProcessNotFoundError) throw HttpProblem.notFound(error.message, instance)
    if (error instanceof EmptyRecordUpdateError) throw HttpProblem.badRequest(error.message, instance)
    if (error instanceof RecordUpdateConflictError) throw HttpProblem.internal(error.message, instance)
  }
}
