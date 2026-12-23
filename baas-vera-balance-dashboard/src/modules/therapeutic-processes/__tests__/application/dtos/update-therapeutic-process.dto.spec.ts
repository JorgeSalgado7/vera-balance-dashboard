import { plainToInstance } from 'class-transformer'
import { validate } from 'class-validator'
import { UpdateTherapeuticProcessDto } from '../../../application/dtos/update-therapeutic-process.dto'
describe('UpdateTherapeuticProcessDto', () => {
  const options = { whitelist: true, forbidNonWhitelisted: true }
  it('accepts a partial update', async () => expect(await validate(plainToInstance(UpdateTherapeuticProcessDto, { patients: ['one'], is_first_time: false }), options)).toEqual([]))
  it.each([{ patients: ['one', 'one'] }, { therapist: null }, { status: 'active' }])('rejects invalid data and fields outside the update contract', async input => {
    expect((await validate(plainToInstance(UpdateTherapeuticProcessDto, input), options)).length).toBeGreaterThan(0)
  })
})
