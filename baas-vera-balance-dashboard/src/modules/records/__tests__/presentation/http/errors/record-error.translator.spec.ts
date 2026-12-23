import { RecordErrorTranslator } from '../../../../presentation/http/errors/record-error.translator'
import { RecordNotFoundError } from '../../../../domain/errors/record.error'
import { HttpProblem } from '../../../../../../shared/http-problem/http-problem.util'
describe('RecordErrorTranslator', () => {
  it('maps the domain error to an HTTP problem', () => {
    try { RecordErrorTranslator.translate(new RecordNotFoundError(), '/records/r'); throw new Error('expected') }
    catch (error) { expect(error).toBeInstanceOf(HttpProblem); expect((error as HttpProblem).getResponse()).toMatchObject({ status: 404, instance: '/records/r' }) }
  })
  it('leaves unknown errors unchanged', () => expect(RecordErrorTranslator.translate(new Error('storage'), '/records/r')).toBeUndefined())
})
