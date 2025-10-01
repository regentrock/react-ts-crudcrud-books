import React, { useEffect, useState } from 'react'
import type { Book, NewBook } from './types'
import { getBooks, addBook as apiAddBook, deleteBook as apiDeleteBook, updateBook as apiUpdate } from './api' // ← Mantém import do api.ts
import BookList from './components/BookList'
import BookForm from './components/BookForm'
import './styles.css'

function App() {
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // carregar livros ao iniciar
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const data = await getBooks()
        setBooks(data)
      } catch (err) {
        console.error('Erro ao carregar livros:', err)
        setError('Erro ao carregar livros')
      } finally {
        setLoading(false)
      }
    }
    fetchBooks()
  }, [])

  // alternar status - VERSÃO SIMPLIFICADA
  const toggleStatus = async (id: string) => {
    try {
      const book = books.find(b => b._id === id)
      if (!book) return

      const newStatus = book.status === 'Lido' ? 'Não lido' : 'Lido'
      
      // Criar objeto atualizado
      const updatedBook = {
        ...book,
        status: newStatus
      }

      await apiUpdate(id, updatedBook)
      
      // Atualizar estado local
      setBooks(prev => prev.map(b => 
        b._id === id ? { ...b, status: newStatus } : b
      ))
      
    } catch (err) {
      console.error('Erro ao atualizar status:', err)
      setError('Erro ao atualizar status')
    }
  }

  // adicionar livro
  const addBook = async (newBook: NewBook) => {
    try {
      const created = await apiAddBook(newBook)
      setBooks(prev => [...prev, created])
    } catch (err) {
      console.error('Erro ao adicionar livro:', err)
      setError('Erro ao adicionar livro')
    }
  }

  // remover livro
  const removeBook = async (id: string) => {
    try {
      await apiDeleteBook(id)
      setBooks(prev => prev.filter(b => b._id !== id))
    } catch (err) {
      console.error('Erro ao remover livro:', err)
      setError('Erro ao remover livro')
    }
  }

  return (
    <div className="container">
      <h1>Catálogo de Livros</h1>

      <BookForm onAdd={addBook} />

      {loading ? (
        <p>Carregando...</p>
      ) : error ? (
        <p style={{ color: 'red' }}>{error}</p>
      ) : (
        <BookList books={books} onDelete={removeBook} onToggle={toggleStatus} />
      )}
    </div>
  )
}

export default App