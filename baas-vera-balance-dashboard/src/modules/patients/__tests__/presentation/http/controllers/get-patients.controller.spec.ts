import { GetPatientsController } from '../../../../presentation/http/controllers/get-patients.controller'
import type { GetPatientsUseCase } from '../../../../application/use-cases/get-patients.use-case'
import { PatientNotFoundError } from '../../../../domain/errors/patient.error'
import { HttpException } from '@nestjs/common'
describe('GetPatientsController', () => {
  const execute = jest.fn()
  const controller = new GetPatientsController({ execute } as unknown as GetPatientsUseCase)
  beforeEach(() => jest.resetAllMocks())
  it('delegates to the use case', async () => {
    const result = { id: 'result' }; execute.mockResolvedValue(result)
    await expect(controller.execute()).resolves.toBe(result)
    expect(execute).toHaveBeenCalledWith()
  })
  it('translates known domain errors', async () => {
    execute.mockRejectedValue(new PatientNotFoundError())
    await expect(controller.execute()).rejects.toMatchObject({ status: 404 })
  })
  it('propagates unknown errors', async () => {
    const error = new Error('storage'); execute.mockRejectedValue(error)
    await expect(controller.execute()).rejects.toBe(error)
  })
})
