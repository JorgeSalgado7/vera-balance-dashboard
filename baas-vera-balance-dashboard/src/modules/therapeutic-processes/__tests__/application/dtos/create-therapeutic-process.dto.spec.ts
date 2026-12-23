import { plainToInstance } from 'class-transformer'
import { validate } from 'class-validator'
import { CreateTherapeuticProcessDto } from '../../../application/dtos/create-therapeutic-process.dto'
describe('CreateTherapeuticProcessDto', () => {
  const valid = { therapy_type: 'individual', therapist: 'therapist', patients: ['patient'], is_first_time: true, consultation_reason: 'reason', goals: 'goals', status: 'active' }
  const options = { whitelist: true, forbidNonWhitelisted: true }
  it('accepts documented fields', async () => expect(await validate(plainToInstance(CreateTherapeuticProcessDto, valid), options)).toEqual([]))
  it.each([{ patients: [] }, { patients: ['same', 'same'] }, { is_first_time: 'true' }, { status: 'other' }, { extra: true }])('rejects invalid data', async changes => {
    expect((await validate(plainToInstance(CreateTherapeuticProcessDto, { ...valid, ...changes }), options)).length).toBeGreaterThan(0)
  })
})
