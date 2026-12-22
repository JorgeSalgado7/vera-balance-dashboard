export interface Guardian { name: string; phone_number: string; relationship: string }
export interface PartnerData { name: string; relationship_time: string; occupation: string }
export interface Patient {
  pk: string; sk: 'PATIENT'; gsi1pk: 'PATIENT'; gsi1sk: string
  name: string; birthday: string; guardian: Guardian | null; phone_number: string | null
  gender: string; educational_level: string; occupation: string; marital_status: string
  partner_data: PartnerData | null; religion: string; address: string; created_at: string; updated_at: string
}
