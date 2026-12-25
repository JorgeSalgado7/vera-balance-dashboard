export const isMinor = (birthday: string, today = new Date()): boolean => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(birthday)) return false
  const birth = new Date(`${birthday}T00:00:00.000Z`)
  if (!Number.isFinite(birth.getTime()) || birth.toISOString().slice(0, 10) !== birthday || birth > today) return false
  const age = today.getUTCFullYear() - birth.getUTCFullYear() -
    (today.getUTCMonth() < birth.getUTCMonth() ||
      (today.getUTCMonth() === birth.getUTCMonth() && today.getUTCDate() < birth.getUTCDate()) ? 1 : 0)
  return age < 18
}
