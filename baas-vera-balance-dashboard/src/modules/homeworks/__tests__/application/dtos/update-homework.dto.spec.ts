import { plainToInstance } from 'class-transformer'
import { validate } from 'class-validator'
import { UpdateHomeworkDto } from '../../../application/dtos/update-homework.dto'
describe('UpdateHomeworkDto', () => {
  const options = { whitelist: true, forbidNonWhitelisted: true }
  it('accepts a valid description', async () => expect(await validate(plainToInstance(UpdateHomeworkDto, { description: 'Nueva' }), options)).toEqual([]))
  it.each([{ description: null }, { description: ' ' }, { record: 'forbidden' }, { therapeutic_process: 'forbidden' }])('rejects invalid and immutable fields', async input => {
    expect((await validate(plainToInstance(UpdateHomeworkDto, input), options)).length).toBeGreaterThan(0)
  })
})
