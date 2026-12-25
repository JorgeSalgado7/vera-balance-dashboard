import { useState } from 'react'
import { Alert, Button, Form, Input, Spin } from 'antd'
import { useHomeworks } from '../hooks/use-homeworks'
export const RecordHomeworks = ({ recordId }: { recordId: string }) => {
  const state = useHomeworks(recordId); const [editing, setEditing] = useState<string | null>(null); const [form] = Form.useForm<{ description: string }>()
  const save = async ({ description }: { description: string }) => { if (await state.save(description.trim(), editing || undefined)) { form.resetFields(); setEditing(null) } }
  return <section className="vb-processes__homeworks"><h4>Tareas de esta sesión</h4>
    {state.error && <Alert type="error" showIcon message={state.error} />}
    {state.loading ? <Spin /> : state.items.length === 0 ? <p>Esta sesión aún no tiene tareas.</p> : <ul>{state.items.map(item => <li key={item.id}><span>{item.description}</span><Button type="link" onClick={() => { setEditing(item.id); form.setFieldValue('description', item.description) }}>Editar</Button></li>)}</ul>}
    <Form form={form} layout="vertical" onFinish={save} disabled={state.pending}>
      <Form.Item name="description" label={editing ? 'Editar tarea' : 'Nueva tarea'} rules={[{ required: true, whitespace: true, message: 'Ingresa la descripción.' }]}><Input.TextArea rows={2} /></Form.Item>
      <Button htmlType="submit" loading={state.pending}>{editing ? 'Guardar cambios' : 'Agregar tarea'}</Button>{editing && <Button type="link" onClick={() => { setEditing(null); form.resetFields() }}>Cancelar</Button>}
    </Form>
  </section>
}
