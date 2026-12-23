import { HomeworkErrorTranslator } from '../../../../presentation/http/errors/homework-error.translator'
import { HomeworkNotFoundError, EmptyHomeworkUpdateError, HomeworkUpdateConflictError } from '../../../../domain/errors/homework.error'
import { HttpProblem } from '../../../../../../shared/http-problem/http-problem.util'
describe('HomeworkErrorTranslator', () => {
  it.each([[new HomeworkNotFoundError(), 404], [new EmptyHomeworkUpdateError(), 400], [new HomeworkUpdateConflictError(), 500]])('maps the error', (error, status) => {
    try { HomeworkErrorTranslator.translate(error, '/homeworks/h'); throw new Error('expected') } catch (value) { expect(value).toBeInstanceOf(HttpProblem); expect((value as HttpProblem).getStatus()).toBe(status) }
  })
})
