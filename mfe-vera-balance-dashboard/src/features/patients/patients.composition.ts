import { ListPatientsUseCase } from './application/use-cases/list-patients.use-case'
import { ListPatientsAdapter } from './infrastructure/adapters/list-patients.adapter'
import { GetPatientUseCase } from './application/use-cases/get-patient.use-case'
import { GetPatientAdapter } from './infrastructure/adapters/get-patient.adapter'
import { CreatePatientUseCase } from './application/use-cases/create-patient.use-case'
import { CreatePatientAdapter } from './infrastructure/adapters/create-patient.adapter'
import { UpdatePatientUseCase } from './application/use-cases/update-patient.use-case'
import { UpdatePatientAdapter } from './infrastructure/adapters/update-patient.adapter'
import { GetTherapistPatientsUseCase } from './application/use-cases/get-therapist-patients.use-case'
import { GetTherapistPatientsAdapter } from './infrastructure/adapters/get-therapist-patients.adapter'

export const listPatients = new ListPatientsUseCase(new ListPatientsAdapter())
export const getPatient = new GetPatientUseCase(new GetPatientAdapter())
export const createPatient = new CreatePatientUseCase(new CreatePatientAdapter())
export const updatePatient = new UpdatePatientUseCase(new UpdatePatientAdapter())
export const getTherapistPatients = new GetTherapistPatientsUseCase(new GetTherapistPatientsAdapter())
