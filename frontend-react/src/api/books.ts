export type Book = {
  _id: string
  title: string
  author: string
  genre?: string
  description?: string
}

export type CreateBookInput = {
  title: string
  author: string
  genre: string
  description: string
}

export type UpdateBookInput = CreateBookInput

const BASE_URL = import.meta.env.VITE_API_BASE_URL as string | undefined

function url(path: string) {
  // If proxy is configured (default), we can just call `/books`.
  if (!BASE_URL) return path
  return `${BASE_URL.replace(/\/$/, '')}${path}`
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url(path), init)
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(text || `Request failed: ${res.status}`)
  }
  return (await res.json()) as T
}

export function listBooks() {
  return request<Book[]>('/books')
}

export function createBook(input: CreateBookInput) {
  return request<Book>('/books', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })
}

export function deleteBook(id: string) {
  return request<{ message: string }>(`/books/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  })
}

export function updateBook(id: string, input: UpdateBookInput) {
  return request<{ message: string }>(`/books/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })
}

