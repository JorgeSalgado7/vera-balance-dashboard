import { CreatePatientController } from '../../../../presentation/http/controllers/create-patient.controller'
import type { CreatePatientUseCase } from '../../../../application/use-cases/create-patient.use-case'
import { EmptyPatientUpdateError } from '../../../../domain/errors/patient.error'
import { HttpException } from '@nestjs/common'
describe('CreatePatientController', () => {
  const execute = jest.fn()
  const controller = new CreatePatientController({ execute } as unknown as CreatePatientUseCase)
  beforeEach(() => jest.resetAllMocks())
  it('delegates to the use case', async () => {
    const result = { id: 'result' }; execute.mockResolvedValue(result)
    await expect(controller.execute({ name: 'Ana' })).resolves.toBe(result)
    expect(execute).toHaveBeenCalledWith({ name: 'Ana' })
  })
  it('translates known domain errors', async () => {
    execute.mockRejectedValue(new EmptyPatientUpdateError())
    await expect(controller.execute({ name: 'Ana' })).rejects.toMatchObject({ status: 400 })
  })
  it('propagates unknown errors', async () => {
    const error = new Error('storage'); execute.mockRejectedValue(error)
    await expect(controller.execute({ name: 'Ana' })).rejects.toBe(error)
  })
})
