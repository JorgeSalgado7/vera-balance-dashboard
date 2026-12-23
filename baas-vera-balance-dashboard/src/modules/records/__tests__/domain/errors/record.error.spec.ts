import { RecordNotFoundError } from '../../../domain/errors/record.error'
describe('RecordNotFoundError', () => {
  it('is an error with a descriptive message', () => { const error = new RecordNotFoundError(); expect(error).toBeInstanceOf(Error); expect(error.message).not.toBe('') })
})
