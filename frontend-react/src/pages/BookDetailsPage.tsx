import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import type { Book } from '../api/books'
import { useBooks } from '../hooks/useBooks'

const GENRES = ['Fiction', 'Non-Fiction', 'Technology', 'Science', 'Other'] as const

function toForm(book: Book) {
  return {
    title: book.title || '',
    author: book.author || '',
    genre: (book.genre || 'Other') as (typeof GENRES)[number],
    description: book.description || '',
  }
}

export function BookDetailsPage() {
  const navigate = useNavigate()
  const { id } = useParams()
  const { data: books, status, error, update } = useBooks()

  const book = useMemo(() => (id ? books.find((b) => b._id === id) : undefined), [books, id])
  const [saving, setSaving] = useState(false)

  const [form, setForm] = useState(() =>
    book ? toForm(book) : toForm({ _id: '', title: '', author: '' }),
  )

  // When book loads async, hydrate once.
  useEffect(() => {
    if (book) setForm(toForm(book))
  }, [book?._id])

  if (!id) {
    return <div className="content-card">Invalid book id.</div>
  }

  if (status === 'loading' && !book) {
    return <div className="content-card">Loading…</div>
  }

  if (!book) {
    return (
      <div className="content-card">
        {error ? <div className="inline-error">{error}</div> : null}
        <div className="muted">Book not found.</div>
        <div style={{ marginTop: 12 }}>
          <button className="primary-btn" onClick={() => navigate('/books')}>
            Back to books
          </button>
        </div>
      </div>
    )
  }

  async function handleSave() {
    if (!form.title.trim() || !form.author.trim()) {
      window.alert('Title and Author are required.')
      return
    }
    setSaving(true)
    try {
      await update(id!, {
        title: form.title.trim(),
        author: form.author.trim(),
        genre: form.genre,
        description: form.description.trim(),
      })
      window.alert('Book updated!')
      navigate('/books')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="content-card">
      <div className="form-grid">
        <input
          value={form.title}
          placeholder="Book Title"
          onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
        />
        <input
          value={form.author}
          placeholder="Author"
          onChange={(e) => setForm((f) => ({ ...f, author: e.target.value }))}
        />

        <select
          value={form.genre}
          onChange={(e) => setForm((f) => ({ ...f, genre: e.target.value as (typeof GENRES)[number] }))}
        >
          {GENRES.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>

        <textarea
          value={form.description}
          placeholder="Description"
          onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
        />
      </div>

      <button className="primary-btn" onClick={() => void handleSave()} disabled={saving}>
        {saving ? 'Saving…' : 'Update Book'}
      </button>
    </div>
  )
}

