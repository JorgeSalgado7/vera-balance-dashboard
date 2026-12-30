import type { SessionRecord } from '../domain/entities/record'

export const SessionMetrics = ({ records, loading, unavailable }: { records: SessionRecord[]; loading: boolean; unavailable: boolean }) => {
  const metrics = [
    { label: 'Total de sesiones', value: records.length },
    { label: 'Sesiones asistidas', value: records.filter(record => record.attendance === 'attended').length },
    { label: 'Sesiones canceladas', value: records.filter(record => record.attendance === 'cancelled').length },
    { label: 'Con retraso', value: records.filter(record => record.attendance === 'late').length },
    { label: 'Sin asistencia', value: records.filter(record => record.attendance === 'absent').length },
  ]
  return <section aria-label="Métricas de sesiones" aria-busy={loading}><dl className="vb-processes__metrics vb-processes__session-metrics">{metrics.map(metric => <div className="vb-processes__metric" key={metric.label}><dt>{metric.label}</dt><dd>{loading || unavailable ? '—' : metric.value}</dd></div>)}</dl></section>
}
