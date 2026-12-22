import { PatientErrorTranslator } from '../../../../presentation/http/errors/patient-error.translator'
import { EmptyPatientUpdateError, PatientNotFoundError, PatientUpdateConflictError, TherapistNotFoundError } from '../../../../domain/errors/patient.error'
import { HttpProblem } from '../../../../../../shared/http-problem/http-problem.util'
describe('PatientErrorTranslator', () => {
  it.each([[new EmptyPatientUpdateError(), 400], [new PatientNotFoundError(), 404], [new TherapistNotFoundError(), 404], [new PatientUpdateConflictError(), 409]])('translates known errors', (error, status) => {
    try { PatientErrorTranslator.translate(error, '/patients/1'); throw new Error('expected translation') }
    catch (translated) {
      expect(translated).toBeInstanceOf(HttpProblem)
      expect((translated as HttpProblem).getStatus()).toBe(status)
      expect((translated as HttpProblem).getResponse()).toMatchObject({ status, instance: '/patients/1', detail: error.message })
    }
  })
  it('does not translate unrelated errors', () => expect(PatientErrorTranslator.translate(new Error('unexpected'), '/patients')).toBeUndefined())
})
