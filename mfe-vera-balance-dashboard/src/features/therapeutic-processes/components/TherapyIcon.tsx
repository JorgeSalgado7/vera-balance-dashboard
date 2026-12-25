import type { ReactNode } from 'react'
import { HeartOutlined, SmileOutlined, TeamOutlined, UserOutlined } from '@ant-design/icons'

export const TherapyIcon = ({ icon }: { icon: string }) => {
  const icons: Record<string, ReactNode> = { UserOutlined: <UserOutlined />, HeartOutlined: <HeartOutlined />, TeamOutlined: <TeamOutlined />, SmileOutlined: <SmileOutlined /> }
  return <span className="vb-processes__icon" aria-hidden="true">{icons[icon] ?? <UserOutlined />}</span>
}
