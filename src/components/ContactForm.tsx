import { useEffect, useRef, useState } from 'react'
import type { Contact } from '../types/Contact'

type Props = {
  onSave: (c: Contact) => void
  editing?: Contact | null
  onCancelEdit: () => void
}

export function ContactForm({ onSave, editing, onCancelEdit }: Props) {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')

  const firstInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (editing) {
      setFirstName(editing.firstName)
      setLastName(editing.lastName)
      setEmail(editing.email)
      setPhone(editing.phone)
    }
    firstInputRef.current?.focus()
  }, [editing])

  const submit = () => {
    if (!firstName || !lastName || !email || !phone) {
      alert('Заполните все поля')
      return
    }

    onSave({
      id: editing ? editing.id : Date.now(),
      firstName,
      lastName,
      email,
      phone,
    })

    clear()
  }

  const clear = () => {
    setFirstName('')
    setLastName('')
    setEmail('')
    setPhone('')
    onCancelEdit()
  }

  return (
    <div className="card">
      <h3>{editing ? 'Редактирование абонента' : 'Новый абонент'}</h3>

      <input ref={firstInputRef} className="input" placeholder="Имя" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
      <input className="input" placeholder="Фамилия" value={lastName} onChange={(e) => setLastName(e.target.value)} />
      <input className="input" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input className="input" placeholder="Телефон" value={phone} onChange={(e) => setPhone(e.target.value)} />

      <div className="actions">
        <button onClick={submit}>{editing ? 'Сохранить' : 'Добавить'}</button>
        <button onClick={clear}>Очистить</button>
        {editing && <button onClick={onCancelEdit}>Отмена</button>}
      </div>
    </div>
  )
}
