import { TherapeuticProcessErrorTranslator } from '../../../../presentation/http/errors/therapeutic-process-error.translator'
import { TherapeuticProcessNotFoundError, TherapeuticProcessRelatedDataError } from '../../../../domain/errors/therapeutic-process.error'
import { HttpProblem } from '../../../../../../shared/http-problem/http-problem.util'
describe('TherapeuticProcessErrorTranslator', () => {
  it.each([[new TherapeuticProcessNotFoundError(), 404], [new TherapeuticProcessRelatedDataError(), 500]])('translates the domain error', (error, status) => {
    try { TherapeuticProcessErrorTranslator.translate(error, '/therapeutic-processes/p'); throw new Error('expected') }
    catch (result) { expect(result).toBeInstanceOf(HttpProblem); expect((result as HttpProblem).getStatus()).toBe(status) }
  })
})
