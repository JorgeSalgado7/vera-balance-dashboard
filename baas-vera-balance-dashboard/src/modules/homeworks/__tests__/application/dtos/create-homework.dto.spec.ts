import { plainToInstance } from 'class-transformer'
import { validate } from 'class-validator'
import { CreateHomeworkDto } from '../../../application/dtos/create-homework.dto'
describe('CreateHomeworkDto', () => {
  const options = { whitelist: true, forbidNonWhitelisted: true }
  it('accepts description and record', async () => expect(await validate(plainToInstance(CreateHomeworkDto, { description: 'Tarea', record: 'record-id' }), options)).toEqual([]))
  it.each([{ description: '', record: 'id' }, { description: 'Tarea', record: '' }, { description: 'Tarea', record: 'id', therapeutic_process: 'forbidden' }])('rejects invalid fields', async input => {
    expect((await validate(plainToInstance(CreateHomeworkDto, input), options)).length).toBeGreaterThan(0)
  })
})
