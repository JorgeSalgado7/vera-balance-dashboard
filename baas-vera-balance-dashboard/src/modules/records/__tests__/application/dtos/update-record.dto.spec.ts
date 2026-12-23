import { plainToInstance } from 'class-transformer'
import { validate } from 'class-validator'
import { UpdateRecordDto } from '../../../application/dtos/update-record.dto'

describe('UpdateRecordDto', () => {
  it('allows partial nullable updates', async () => {
    expect(await validate(plainToInstance(UpdateRecordDto, { resume: null, attendance: 'late' }), { whitelist: true, forbidNonWhitelisted: true })).toEqual([])
  })
  it.each([{ attendance: null }, { session_date: 'invalid' }, { therapeutic_process: 'other' }])('rejects invalid and immutable fields', async input => {
    expect((await validate(plainToInstance(UpdateRecordDto, input), { whitelist: true, forbidNonWhitelisted: true })).length).toBeGreaterThan(0)
  })
})
