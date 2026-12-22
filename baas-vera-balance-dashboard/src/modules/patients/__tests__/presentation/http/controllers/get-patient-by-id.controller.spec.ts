import { GetPatientByIdController } from '../../../../presentation/http/controllers/get-patient-by-id.controller'
import type { GetPatientByIdUseCase } from '../../../../application/use-cases/get-patient-by-id.use-case'
import { PatientNotFoundError } from '../../../../domain/errors/patient.error'
import { HttpException } from '@nestjs/common'
describe('GetPatientByIdController', () => {
  const execute = jest.fn()
  const controller = new GetPatientByIdController({ execute } as unknown as GetPatientByIdUseCase)
  beforeEach(() => jest.resetAllMocks())
  it('delegates to the use case', async () => {
    const result = { id: 'result' }; execute.mockResolvedValue(result)
    await expect(controller.execute('p1')).resolves.toBe(result)
    expect(execute).toHaveBeenCalledWith('p1')
  })
  it('translates known domain errors', async () => {
    execute.mockRejectedValue(new PatientNotFoundError())
    await expect(controller.execute('p1')).rejects.toMatchObject({ status: 404 })
  })
  it('propagates unknown errors', async () => {
    const error = new Error('storage'); execute.mockRejectedValue(error)
    await expect(controller.execute('p1')).rejects.toBe(error)
  })
})
