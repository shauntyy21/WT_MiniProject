import { useEffect, useMemo, useState } from 'react'
import type { CreateBookInput } from '../api/books'

const GENRES = ['Fiction', 'Non-Fiction', 'Technology', 'Science', 'Other'] as const

export function AddBookModal({
  open,
  onClose,
  onSubmit,
  submitting,
}: {
  open: boolean
  onClose: () => void
  onSubmit: (input: CreateBookInput) => Promise<void>
  submitting: boolean
}) {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [genre, setGenre] = useState<(typeof GENRES)[number]>('Fiction')
  const [description, setDescription] = useState('')
  const [error, setError] = useState<string | null>(null)

  const canSubmit = useMemo(() => title.trim() && author.trim(), [title, author])

  useEffect(() => {
    if (!open) return
    setError(null)
  }, [open])

  if (!open) return null

  async function handleSubmit() {
    if (!canSubmit) {
      setError('Title and Author are required.')
      return
    }
    setError(null)
    await onSubmit({
      title: title.trim(),
      author: author.trim(),
      genre,
      description: description.trim(),
    })
    setTitle('')
    setAuthor('')
    setGenre('Fiction')
    setDescription('')
    onClose()
  }

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label="Add book">
      <div className="modal-content">
        <h2>Add Book</h2>

        <input value={title} placeholder="Title" onChange={(e) => setTitle(e.target.value)} />
        <input value={author} placeholder="Author" onChange={(e) => setAuthor(e.target.value)} />

        <select value={genre} onChange={(e) => setGenre(e.target.value as (typeof GENRES)[number])}>
          {GENRES.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>

        <textarea
          value={description}
          placeholder="Description"
          onChange={(e) => setDescription(e.target.value)}
        />

        {error ? <div className="inline-error">{error}</div> : null}

        <button onClick={() => void handleSubmit()} disabled={submitting}>
          {submitting ? 'Adding…' : 'Add'}
        </button>
        <button onClick={onClose} disabled={submitting} className="secondary-btn">
          Cancel
        </button>
      </div>
    </div>
  )
}

