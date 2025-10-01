import React, { useState } from 'react'
import type { NewBook } from '../types'
import '../styles.css'

type Props = {
  onAdd: (book: NewBook) => void
}

const BookForm: React.FC<Props> = ({ onAdd }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [status, setStatus] = useState<'Lido' | 'Não lido'>('Não lido')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !author.trim()) return

    // envia objeto completo do tipo NewBook
    onAdd({
      title: title.trim(),
      author: author.trim(),
      status
    })

    // resetar form
    setTitle('')
    setAuthor('')
    setStatus('Não lido')
  }

  return (
    <form onSubmit={handleSubmit} className="book-form">
      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Título"
      />
      <input
        value={author}
        onChange={e => setAuthor(e.target.value)}
        placeholder="Autor"
      />
      <select
        value={status}
        onChange={e => setStatus(e.target.value as 'Lido' | 'Não lido')}
      >
        <option value="Não lido">Não lido</option>
        <option value="Lido">Lido</option>
      </select>
      <button type="submit">Adicionar</button>
    </form>
  )
}

export default BookForm
