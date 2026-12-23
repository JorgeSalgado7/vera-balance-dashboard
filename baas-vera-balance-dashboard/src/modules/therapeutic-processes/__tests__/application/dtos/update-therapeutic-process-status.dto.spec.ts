import { plainToInstance } from 'class-transformer'
import { validate } from 'class-validator'
import { UpdateTherapeuticProcessStatusDto } from '../../../application/dtos/update-therapeutic-process-status.dto'
describe('UpdateTherapeuticProcessStatusDto', () => {
  it.each(['active', 'discharged', 'interrupted', 'cancelled'])('accepts %s', async status => expect(await validate(plainToInstance(UpdateTherapeuticProcessStatusDto, { status }))).toEqual([]))
  it('rejects other values', async () => expect((await validate(plainToInstance(UpdateTherapeuticProcessStatusDto, { status: 'invalid' }))).length).toBeGreaterThan(0))
})
