import axios from 'axios'
import type { Book, NewBook } from './types'

export const API_URL = 'https://crudcrud.com/api/934a03611a944c619e8436d92b8b6360/books'

// Listar livros
export const getBooks = async (): Promise<Book[]> => {
  const { data } = await axios.get<Book[]>(API_URL)
  return data
}

// Adicionar livro
export const addBook = async (book: NewBook): Promise<Book> => {
  const { data } = await axios.post<Book>(API_URL, book)
  return data
}

// Remover livro
export const deleteBook = async (id: string): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`)
}

// Atualizar livro - VERSÃO CORRIGIDA
export const updateBook = async (id: string, book: Book): Promise<Book> => {
  try {
    // Para o CRUDCRUD, precisamos enviar apenas os campos de dados, não o _id
    const { _id, ...bookData } = book
    
    const response = await axios.put(`${API_URL}/${id}`, bookData)
    
    // Se a resposta for bem-sucedida mas não tiver dados, retornamos o livro original
    if (!response.data) {
      return book
    }
    
    return response.data
  } catch (error: any) {
    console.error('Erro no updateBook:', error)
    
    // Se for erro 200 com resposta vazia, considera sucesso
    if (error.response && error.response.status === 200) {
      return book
    }
    
    throw error
  }
}