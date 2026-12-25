import type { Patient } from '../../domain/entities/patient'
import { locales } from '../../../../locales'

export const mapPatient = (value: unknown): Patient => {
  if (!value || typeof value !== 'object') throw new Error(locales.api.requestError)
  const p = value as Record<string, unknown>
  const guardian = p.guardian as Record<string, unknown> | null
  const partner = p.partner_data as Record<string, unknown> | null
  if (typeof p.id !== 'string' || typeof p.name !== 'string' || typeof p.birthday !== 'string' ||
    (p.phone_number !== null && typeof p.phone_number !== 'string') ||
    (p.gender !== 'Masculino' && p.gender !== 'Femenino') ||
    !['Kinder', 'Primaria', 'Secundaria', 'Preparatoria', 'Universidad', 'Maestría', 'Sin estudios'].includes(p.educational_level as string) ||
    !['Soltero', 'Casado', 'En una relación', 'Viudo'].includes(p.marital_status as string) ||
    typeof p.occupation !== 'string' || typeof p.religion !== 'string' || typeof p.address !== 'string' ||
    typeof p.created_at !== 'string' || typeof p.updated_at !== 'string' ||
    (guardian !== null && (!guardian || typeof guardian.name !== 'string' || typeof guardian.phone_number !== 'string' || typeof guardian.relationship !== 'string')) ||
    (partner !== null && (!partner || typeof partner.name !== 'string' || typeof partner.relationship_time !== 'string' || typeof partner.occupation !== 'string'))) throw new Error(locales.api.requestError)
  return { id: p.id, name: p.name, birthday: p.birthday, phoneNumber: p.phone_number as string | null, gender: p.gender,
    educationalLevel: p.educational_level as Patient['educationalLevel'], occupation: p.occupation,
    maritalStatus: p.marital_status as Patient['maritalStatus'], religion: p.religion, address: p.address,
    guardian: guardian ? { name: guardian.name as string, phoneNumber: guardian.phone_number as string, relationship: guardian.relationship as string } : null,
    partnerData: partner ? { name: partner.name as string, relationshipTime: partner.relationship_time as string, occupation: partner.occupation as string } : null,
    createdAt: p.created_at, updatedAt: p.updated_at }
}
