import { GetTherapyTypesUseCase } from '../../../application/use-cases/get-therapy-types.use-case'
describe('GetTherapyTypesUseCase', () => {
  it('returns the catalog supplied by its repository', async () => {
    const findAll = jest.fn().mockResolvedValue([{ id: 'individual', name: 'Individual', icon: 'UserOutlined' }])
    await expect(new GetTherapyTypesUseCase({ findAll }).execute()).resolves.toEqual([{ id: 'individual', name: 'Individual', icon: 'UserOutlined' }])
    expect(findAll).toHaveBeenCalledTimes(1)
  })
  it('propagates repository failures', async () => {
    const error = new Error('catalog unavailable')
    await expect(new GetTherapyTypesUseCase({ findAll: jest.fn().mockRejectedValue(error) }).execute()).rejects.toBe(error)
  })
})
