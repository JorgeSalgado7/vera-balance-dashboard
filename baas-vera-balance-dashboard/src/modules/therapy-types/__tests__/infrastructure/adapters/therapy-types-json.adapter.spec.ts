import { TherapyTypesJsonAdapter } from '../../../infrastructure/adapters/therapy-types-json.adapter'
describe('TherapyTypesJsonAdapter', () => {
  it('reads the documented catalog', async () => {
    await expect(new TherapyTypesJsonAdapter().findAll()).resolves.toEqual([
      { id: 'individual', name: 'Individual', icon: 'UserOutlined' },
      { id: 'couple', name: 'Pareja', icon: 'HeartOutlined' },
      { id: 'family', name: 'Familiar', icon: 'TeamOutlined' },
      { id: 'child', name: 'Infantil', icon: 'SmileOutlined' },
    ])
  })
  it('does not allow callers to mutate the catalog', async () => {
    const adapter = new TherapyTypesJsonAdapter()
    const result = await adapter.findAll(); result[0].name = 'Changed'; result.pop()
    expect(await adapter.findAll()).toHaveLength(4)
    expect((await adapter.findAll())[0].name).toBe('Individual')
  })
})
