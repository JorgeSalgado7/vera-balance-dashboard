import { EmptyPatientUpdateError, PatientNotFoundError, PatientUpdateConflictError, TherapistNotFoundError } from '../../../domain/errors/patient.error'
describe('patient domain errors', () => {
  it.each([EmptyPatientUpdateError, PatientNotFoundError, PatientUpdateConflictError, TherapistNotFoundError])('provides an error message for %s', ErrorType => {
    const error = new ErrorType()
    expect(error).toBeInstanceOf(Error)
    expect(error.message.length).toBeGreaterThan(0)
  })
})
