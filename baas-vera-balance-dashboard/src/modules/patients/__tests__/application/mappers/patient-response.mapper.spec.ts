import { PatientResponseMapper } from '../../../application/mappers/patient-response.mapper'
import { patient } from '../../fixtures/patient.fixture'
describe('PatientResponseMapper', () => {
  it('returns only public properties and normalizes optional fields', () => {
    const result = PatientResponseMapper.toResponse({ ...patient, guardian: undefined, phone_number: undefined, partner_data: undefined, private_value: 'secret' } as never)
    expect(result).toMatchObject({ id: 'patient-1', guardian: null, phone_number: null, partner_data: null })
    for (const key of ['pk', 'sk', 'gsi1pk', 'gsi1sk', 'private_value']) expect(result).not.toHaveProperty(key)
  })
})
