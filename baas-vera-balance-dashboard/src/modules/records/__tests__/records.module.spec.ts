jest.mock('../../users/infrastructure/persistance/models/user.model', () => ({ UserModel: {} }))
import { Test } from '@nestjs/testing'
import request from 'supertest'
import { RecordsModule } from '../records.module'
import { FindRecordByIdDynamooseAdapter } from '../infrastructure/persistance/adapters/find-record-by-id-dynamoose.adapter'
import { HttpProblemFilter } from '../../../shared/http-problem/http-problem.filter'
describe('RecordsModule', () => {
  it('wires GET /records/:recordId and returns 404 for missing records', async () => {
    const findById = jest.fn().mockResolvedValueOnce({ pk: 'r', session_date: '2026-01-01T00:00:00Z', attendance: 'attended', therapeutic_process: 'p', created_at: 'date', updated_at: 'date' }).mockResolvedValueOnce(null)
    const module = await Test.createTestingModule({ imports: [RecordsModule] }).overrideProvider(FindRecordByIdDynamooseAdapter).useValue({ findById }).compile()
    const app = module.createNestApplication(); app.useGlobalFilters(new HttpProblemFilter())
    try {
      await app.init()
      await request(app.getHttpServer()).get('/records/r').expect(200).expect(response => expect(response.body).toMatchObject({ id: 'r', therapeutic_process: 'p' }))
      await request(app.getHttpServer()).get('/records/missing').expect(404)
    } finally { await app.close() }
  })
})
