import React from 'react'
import type { Book } from '../types'
import '../styles.css'

type Props = {
  book: Book
  onDelete: (id: string) => void
  onToggle: (id: string) => void  // ← MUDADO: onToggleStatus para onToggle
}

const BookItem: React.FC<Props> = ({ book, onDelete, onToggle }) => {
  return (
    <div className="book-item">
      <div>
        <strong>{book.title}</strong>
        <div className="meta">{book.author} • {book.status}</div>
      </div>

      <div className="actions">
        <button onClick={() => onToggle(book._id)}>{book.status === 'Lido' ? 'Marcar Não lido' : 'Marcar Lido'}</button>
        <button onClick={() => onDelete(book._id)}>Remover</button>
      </div>
    </div>
  )
}

export default BookItem