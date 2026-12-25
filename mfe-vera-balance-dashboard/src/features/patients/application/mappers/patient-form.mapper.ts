import type { PatientInput } from '../../domain/entities/patient'
import { isMinor } from '../../domain/is-minor'

export type PatientFormValues = PatientInput

export const mapPatientForm = (
  values: PatientFormValues,
  options: { existing?: Pick<PatientInput, 'guardian' | 'partnerData'> | null; requireGuardian?: boolean; hidePartner?: boolean } = {},
): PatientInput => {
  const showGuardian = options.requireGuardian || isMinor(values.birthday)
  const showPartner = !options.hidePartner && (values.maritalStatus === 'Casado' || values.maritalStatus === 'En una relación')
  const partner = values.partnerData
  const hasPartner = Boolean(partner && [partner.name, partner.relationshipTime, partner.occupation].some(value => value?.trim()))

  return {
    name: values.name.trim(), birthday: values.birthday, phoneNumber: values.phoneNumber?.trim() || null,
    gender: values.gender, educationalLevel: values.educationalLevel, occupation: values.occupation.trim(),
    maritalStatus: values.maritalStatus, religion: values.religion.trim(), address: values.address.trim(),
    guardian: showGuardian && values.guardian ? { name: values.guardian.name.trim(), phoneNumber: values.guardian.phoneNumber.trim(), relationship: values.guardian.relationship.trim() } : options.existing?.guardian ?? null,
    partnerData: showPartner ? (hasPartner && partner ? { name: partner.name.trim(), relationshipTime: partner.relationshipTime.trim(), occupation: partner.occupation.trim() } : null) : options.existing?.partnerData ?? null,
  }
}
