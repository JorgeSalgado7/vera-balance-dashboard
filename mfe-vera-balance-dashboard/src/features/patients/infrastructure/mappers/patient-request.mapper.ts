import type { PatientInput } from '../../domain/entities/patient'
export const mapPatientRequest = (p: PatientInput) => ({
  name: p.name, birthday: p.birthday, phone_number: p.phoneNumber, gender: p.gender,
  educational_level: p.educationalLevel, occupation: p.occupation, marital_status: p.maritalStatus,
  religion: p.religion, address: p.address,
  guardian: p.guardian ? { name: p.guardian.name, phone_number: p.guardian.phoneNumber, relationship: p.guardian.relationship } : null,
  partner_data: p.partnerData ? { name: p.partnerData.name, relationship_time: p.partnerData.relationshipTime, occupation: p.partnerData.occupation } : null,
})
