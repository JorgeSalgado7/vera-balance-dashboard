import { DuplicateProcessPatientsError, InvalidChildPatientError, InvalidPatientCountError, InvalidTherapyTypeError } from '../../../domain/errors/therapeutic-process.error'
describe('therapeutic process errors', () => {
  it.each([[InvalidTherapyTypeError, 'therapy_type'], [DuplicateProcessPatientsError, 'patients'], [InvalidPatientCountError, 'patients'], [InvalidChildPatientError, 'patients']])('identifies the affected field', (ErrorType, field) => {
    const error = new ErrorType()
    expect(error).toBeInstanceOf(Error)
    expect(error.field).toBe(field)
    expect(error.message).not.toBe('')
  })
})
