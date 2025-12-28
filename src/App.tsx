import { useEffect, useState } from 'react'
import './App.css'
import type { Contact } from './types/Contact'
import { ContactForm } from './components/ContactForm'
import { ContactList } from './components/ContactList'
import { SearchBar } from './components/SearchBar'

export default function App() {
  const [contacts, setContacts] = useState<Contact[]>([])
  const [editing, setEditing] = useState<Contact | null>(null)
  const [search, setSearch] = useState('')

  const filtered = contacts.filter((c) =>
    c.lastName.toLowerCase().includes(search.toLowerCase())
  )

  const saveContact = (c: Contact) => {
    setContacts((prev) => {
      const exists = prev.find((x) => x.id === c.id)
      return exists ? prev.map((x) => (x.id === c.id ? c : x)) : [...prev, c]
    })
    setEditing(null)
  }

  const saveToLS = () => {
    localStorage.setItem('contacts', JSON.stringify(contacts))
    alert('Сохранено')
  }

  const loadFromLS = () => {
    const data = localStorage.getItem('contacts')
    if (data) setContacts(JSON.parse(data))
  }

  return (
    <div className="page">
      <h1>Телефонная книга</h1>

      <div className="top">
        <SearchBar value={search} onChange={setSearch} />
        <button onClick={saveToLS}>Сохранить в localStorage</button>
        <button onClick={loadFromLS}>Загрузить из localStorage</button>
      </div>

      <div className="layout">
        <ContactForm onSave={saveContact} editing={editing} onCancelEdit={() => setEditing(null)} />
        <ContactList contacts={filtered} onEdit={setEditing} onDelete={(id) => setContacts((p) => p.filter((c) => c.id !== id))} />
      </div>
    </div>
  )
}
