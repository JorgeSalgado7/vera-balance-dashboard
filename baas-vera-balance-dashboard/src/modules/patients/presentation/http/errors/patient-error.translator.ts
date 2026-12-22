import { PatientNotFoundError, PatientUpdateConflictError, EmptyPatientUpdateError, TherapistNotFoundError } from '../../../domain/errors/patient.error'
import { HttpProblem } from '../../../../../shared/http-problem/http-problem.util'
export class PatientErrorTranslator {
  static translate(error: unknown, instance: string): never | void {
    if (error instanceof PatientNotFoundError || error instanceof TherapistNotFoundError) throw HttpProblem.notFound(error.message, instance)
    if (error instanceof PatientUpdateConflictError) throw HttpProblem.conflict(error.message, instance)
    if (error instanceof EmptyPatientUpdateError) throw HttpProblem.badRequest(error.message, instance)
  }
}
