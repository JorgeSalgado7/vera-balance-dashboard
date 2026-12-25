export type Gender = 'Masculino' | 'Femenino'
export type EducationalLevel = 'Kinder' | 'Primaria' | 'Secundaria' | 'Preparatoria' | 'Universidad' | 'Maestría' | 'Sin estudios'
export type MaritalStatus = 'Soltero' | 'Casado' | 'En una relación' | 'Viudo'
export interface Guardian { name: string; phoneNumber: string; relationship: string }
export interface PartnerData { name: string; relationshipTime: string; occupation: string }
export interface PatientInput {
  name: string; birthday: string; guardian: Guardian | null; phoneNumber: string | null; gender: Gender
  educationalLevel: EducationalLevel; occupation: string; maritalStatus: MaritalStatus
  partnerData: PartnerData | null; religion: string; address: string
}
export interface Patient extends PatientInput { id: string; createdAt: string; updatedAt: string }
