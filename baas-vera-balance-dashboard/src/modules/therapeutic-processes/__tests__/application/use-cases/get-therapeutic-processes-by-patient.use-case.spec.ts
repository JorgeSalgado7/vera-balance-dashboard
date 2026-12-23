import { GetTherapeuticProcessesByPatientUseCase } from '../../../application/use-cases/get-therapeutic-processes-by-patient.use-case'
import type { ResolveTherapeuticProcessService } from '../../../application/services/resolve-therapeutic-process.service'
import type { GetPatientByIdUseCase } from '../../../../patients/application/use-cases/get-patient-by-id.use-case'
describe('GetTherapeuticProcessesByPatientUseCase', () => {
  it('verifies the patient and resolves their processes', async () => {
    const findByPatient = jest.fn().mockResolvedValue([{ pk: 'p' }]); const patients = { execute: jest.fn().mockResolvedValue({ id: 'a' }) }; const resolver = { execute: jest.fn().mockResolvedValue({ id: 'p' }) }
    await expect(new GetTherapeuticProcessesByPatientUseCase({ findByPatient }, patients as unknown as GetPatientByIdUseCase, resolver as unknown as ResolveTherapeuticProcessService).execute('a')).resolves.toEqual([{ id: 'p' }])
    expect(patients.execute).toHaveBeenCalledWith('a'); expect(findByPatient).toHaveBeenCalledWith('a')
  })
})
