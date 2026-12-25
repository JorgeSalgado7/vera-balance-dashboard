import type { Patient } from '../domain/entities/patient'
import { ArrowDownOutlined, ArrowUpOutlined, MinusOutlined } from '@ant-design/icons'
import { getPatientMetrics } from '../application/services/get-patient-metrics'

interface PatientsSummaryProps {
  patients: Patient[]
  therapistSelected: boolean
  loading: boolean
  error: boolean
}

export const PatientsSummary = ({ patients, therapistSelected, loading, error }: PatientsSummaryProps) => {
  const unavailable = loading || error
  const counts = getPatientMetrics(patients)
  const metrics = [
    { label: therapistSelected ? 'Pacientes del terapeuta' : 'Total de pacientes', value: counts.total, change: null, description: 'Sin comparación histórica disponible para el total.' },
    { label: 'Pacientes nuevos este mes', ...counts.month, description: 'Comparado con el tiempo transcurrido del mes anterior, limitado a su duración.' },
    { label: 'Pacientes nuevos esta semana', ...counts.week, description: 'Comparado con el mismo tiempo transcurrido de la semana anterior.' },
  ]

  return <section className="vb-patients__summary" aria-label="Métricas de pacientes" aria-busy={loading} title={therapistSelected ? 'Los periodos usan la fecha de registro de los pacientes actualmente asociados al terapeuta.' : undefined}>
    <dl className="vb-patients__metrics">
      {metrics.map(metric => <div className="vb-patients__metric" key={metric.label}>
        <dt>{metric.label}</dt>
        <dd>
          <span className="vb-patients__metric-value">{unavailable ? '—' : metric.value}</span>
          {!unavailable && metric.change !== null && <span className={`vb-patients__trend vb-patients__trend--${metric.change === 0 ? 'neutral' : metric.change > 0 ? 'up' : 'down'}`} title={metric.description} aria-label={`${metric.description} Cambio: ${metric.change > 0 ? '+' : ''}${metric.change}.`}>
            {metric.change === 0 ? <MinusOutlined /> : metric.change > 0 ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
            <span>{Math.abs(metric.change)}</span>
          </span>}
        </dd>
      </div>)}
    </dl>
  </section>
}
