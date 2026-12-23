import { TherapeuticProcessNotFoundError, TherapeuticProcessRelatedDataError, InvalidTherapyTypeError, DuplicateProcessPatientsError, InvalidPatientCountError, InvalidChildPatientError, InvalidProcessTherapistError, ProcessPatientNotFoundError, TherapeuticProcessWriteConflictError } from '../../../domain/errors/therapeutic-process.error'
import { PatientNotFoundError } from '../../../../patients/domain/errors/patient.error'
import { UserNotFoundError } from '../../../../users/domain/errors/user.error'
import { HttpProblem } from '../../../../../shared/http-problem/http-problem.util'
export class TherapeuticProcessErrorTranslator {
  static translate(error: unknown, instance: string): never | void {
    if (error instanceof PatientNotFoundError || error instanceof ProcessPatientNotFoundError || error instanceof TherapeuticProcessNotFoundError || error instanceof UserNotFoundError) throw HttpProblem.notFound(error.message, instance)
    if (error instanceof InvalidTherapyTypeError || error instanceof DuplicateProcessPatientsError || error instanceof InvalidPatientCountError || error instanceof InvalidChildPatientError || error instanceof InvalidProcessTherapistError) throw HttpProblem.badRequest(error.message, instance)
    if (error instanceof TherapeuticProcessWriteConflictError) throw HttpProblem.conflict(error.message, instance)
    if (error instanceof TherapeuticProcessRelatedDataError) throw HttpProblem.internal(error.message, instance)
  }
}
