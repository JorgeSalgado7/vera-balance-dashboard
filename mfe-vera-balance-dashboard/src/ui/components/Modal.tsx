import { Modal as AntModal } from 'antd'
import type { ModalProps } from 'antd'

export const Modal = ({ className, ...props }: ModalProps) => <AntModal {...props} className={['vb-modal', className].filter(Boolean).join(' ')} centered width="var(--vb-modal-width)" />
