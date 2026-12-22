import { plainToInstance } from 'class-transformer'
import { validate } from 'class-validator'
import { CreatePatientDto, UpdatePatientDto } from '../../../application/dtos/patient.dto'
const input = { name: 'Ana', birthday: '2000-01-01', gender: 'Femenino', educational_level: 'Universidad', occupation: 'Docente', marital_status: 'Soltero', religion: 'Ninguna', address: 'Direccion' }
describe('patient DTOs', () => {
  const options = { whitelist: true, forbidNonWhitelisted: true }
  it('accepts complete data and nullable optional values', async () => {
    expect(await validate(plainToInstance(CreatePatientDto, { ...input, guardian: null, phone_number: null, partner_data: null }), options)).toEqual([])
  })
  it.each([{ name: ' ' }, { birthday: '2025-02-30' }, { gender: 'unknown' }, { educational_level: 'unknown' }, { marital_status: 'unknown' }, { guardian: { name: 'Tutor' } }, { partner_data: { name: 'P' } }, { pk: 'forged' }])('rejects invalid or forbidden data %j', async changes => {
    expect((await validate(plainToInstance(CreatePatientDto, { ...input, ...changes }), options)).length).toBeGreaterThan(0)
  })
  it('allows partial updates and rejects null for mandatory values', async () => {
    expect(await validate(plainToInstance(UpdatePatientDto, { guardian: null }), options)).toEqual([])
    expect((await validate(plainToInstance(UpdatePatientDto, { name: null }), options)).length).toBeGreaterThan(0)
  })
})
