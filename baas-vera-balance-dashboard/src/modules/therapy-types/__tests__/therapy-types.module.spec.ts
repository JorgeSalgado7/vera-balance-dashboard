import { Test } from '@nestjs/testing'
import request from 'supertest'
import { TherapyTypesModule } from '../therapy-types.module'
import { GetTherapyTypesUseCase } from '../application/use-cases/get-therapy-types.use-case'
import { TherapyTypesJsonAdapter } from '../infrastructure/adapters/therapy-types-json.adapter'
import { HttpProblemFilter } from '../../../shared/http-problem/http-problem.filter'

describe('TherapyTypesModule', () => {
  it('connects the JSON adapter to GET /therapy-types', async () => {
    const module = await Test.createTestingModule({ imports: [TherapyTypesModule] }).compile()
    const app = module.createNestApplication()
    app.useGlobalFilters(new HttpProblemFilter())
    try {
      await app.init()
      expect(module.get('TherapyTypesRepository')).toBe(module.get(TherapyTypesJsonAdapter))
      expect(module.get(GetTherapyTypesUseCase)).toBeInstanceOf(GetTherapyTypesUseCase)
      const response = await request(app.getHttpServer()).get('/therapy-types').expect(200)
      expect(response.body).toEqual([
        { id: 'individual', name: 'Individual', icon: 'UserOutlined' },
        { id: 'couple', name: 'Pareja', icon: 'HeartOutlined' },
        { id: 'family', name: 'Familiar', icon: 'TeamOutlined' },
        { id: 'child', name: 'Infantil', icon: 'SmileOutlined' },
      ])
      await request(app.getHttpServer()).post('/therapy-types').send({}).expect(404)
    } finally { await app.close() }
  })
  it('returns a sanitized error when the catalog cannot be read', async () => {
    const module = await Test.createTestingModule({ imports: [TherapyTypesModule] }).overrideProvider(TherapyTypesJsonAdapter).useValue({ findAll: jest.fn().mockRejectedValue(new Error('private detail')) }).compile()
    const app = module.createNestApplication(); app.useGlobalFilters(new HttpProblemFilter())
    const log = jest.spyOn(console, 'error').mockImplementation(() => {})
    try {
      await app.init()
      const response = await request(app.getHttpServer()).get('/therapy-types').expect(500)
      expect(response.headers['content-type']).toContain('application/problem+json')
      expect(JSON.stringify(response.body)).not.toContain('private detail')
    } finally { log.mockRestore(); await app.close() }
  })
})
