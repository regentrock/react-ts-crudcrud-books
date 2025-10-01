import React from 'react'
import type { Book } from '../types'
import BookItem from './BookItem'
import '../styles.css'

type Props = {
  books: Book[]
  onDelete: (id: string) => void
  onToggle: (id: string) => void  // ← MUDADO: onToggleStatus para onToggle
}

const BookList: React.FC<Props> = ({ books, onDelete, onToggle }) => {
  if (books.length === 0) return <p>Nenhum livro cadastrado.</p>
  return (
    <div className="book-list">
      {books.map(b => (
        <BookItem key={b._id} book={b} onDelete={onDelete} onToggle={onToggle} />  // ← MUDADO
      ))}
    </div>
  )
}

export default BookList