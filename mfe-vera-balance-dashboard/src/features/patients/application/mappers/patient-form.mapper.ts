import type { PatientInput } from '../../domain/entities/patient'
export type PatientFormValues = PatientInput & { hasGuardian?: boolean; hasPartner?: boolean }
export const mapPatientForm = (values: PatientFormValues): PatientInput => ({
  name: values.name.trim(), birthday: values.birthday, phoneNumber: values.phoneNumber?.trim() || null,
  gender: values.gender, educationalLevel: values.educationalLevel, occupation: values.occupation.trim(),
  maritalStatus: values.maritalStatus, religion: values.religion.trim(), address: values.address.trim(),
  guardian: values.hasGuardian && values.guardian ? { name: values.guardian.name.trim(), phoneNumber: values.guardian.phoneNumber.trim(), relationship: values.guardian.relationship.trim() } : null,
  partnerData: values.hasPartner && values.partnerData ? { name: values.partnerData.name.trim(), relationshipTime: values.partnerData.relationshipTime.trim(), occupation: values.partnerData.occupation.trim() } : null,
})
