import type { Patient } from '../../domain/entities/patient'

export const getPatientMetrics = (patients: Patient[], now = new Date()) => {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const week = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (today.getDay() + 6) % 7)
  const previousWeek = new Date(week.getFullYear(), week.getMonth(), week.getDate() - 7)
  const month = new Date(today.getFullYear(), today.getMonth(), 1)
  const previousMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1)
  const dates = patients.map(patient => Date.parse(patient.createdAt)).filter(Number.isFinite)

  const compare = (start: Date, previousStart: Date) => {
    const currentStart = start.getTime()
    const previousStartTime = previousStart.getTime()
    const currentEnd = now.getTime()
    const previousEnd = Math.min(previousStartTime + (currentEnd - currentStart), currentStart)
    const value = dates.filter(date => date >= currentStart && date <= currentEnd).length
    const previous = dates.filter(date => date >= previousStartTime && date < previousEnd).length
    return { value, change: value - previous }
  }

  return {
    total: patients.length,
    week: compare(week, previousWeek),
    month: compare(month, previousMonth),
  }
}
