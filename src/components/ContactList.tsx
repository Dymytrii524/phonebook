import type { Contact } from '../types/Contact'

type Props = {
  contacts: Contact[]
  onEdit: (c: Contact) => void
  onDelete: (id: number) => void
}

export function ContactList({ contacts, onEdit, onDelete }: Props) {
  return (
    <div className="card">
      <h3>Список абонентов ({contacts.length})</h3>

      {contacts.map((c) => (
        <div key={c.id} className="contact">
          <div>
            <strong>{c.firstName} {c.lastName}</strong>
            <div>Email: {c.email}</div>
            <div>Телефон: {c.phone}</div>
          </div>
          <div className="actions">
            <button onClick={() => onEdit(c)}>Редактировать</button>
            <button className="danger" onClick={() => onDelete(c.id)}>Удалить</button>
          </div>
        </div>
      ))}
    </div>
  )
}
