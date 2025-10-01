export type BookStatus = 'Lido' | 'Não lido'


export interface Book {
_id: string // id retornado pelo crudcrud
title: string
author: string
status: BookStatus
}


// Para criar um livro antes de ter _id
export type NewBook = Omit<Book, '_id'>