import { GetTherapyTypesController } from '../../../../presentation/http/controllers/get-therapy-types.controller'
import type { GetTherapyTypesUseCase } from '../../../../application/use-cases/get-therapy-types.use-case'
describe('GetTherapyTypesController', () => {
  it('returns the use case result', async () => {
    const result = [{ id: 'individual', name: 'Individual', icon: 'UserOutlined' }]
    const execute = jest.fn().mockResolvedValue(result)
    const controller = new GetTherapyTypesController({ execute } as unknown as GetTherapyTypesUseCase)
    await expect(controller.execute()).resolves.toBe(result)
    expect(execute).toHaveBeenCalledTimes(1)
  })
  it('propagates unexpected errors to the global filter', async () => {
    const error = new Error('catalog unavailable')
    const controller = new GetTherapyTypesController({ execute: jest.fn().mockRejectedValue(error) } as unknown as GetTherapyTypesUseCase)
    await expect(controller.execute()).rejects.toBe(error)
  })
})
