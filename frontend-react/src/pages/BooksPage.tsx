import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Book } from '../api/books'
import { AddBookModal } from '../components/AddBookModal'
import { useDebouncedValue } from '../hooks/useDebouncedValue'
import { useBooks } from '../hooks/useBooks'

export function BooksPage() {
  const navigate = useNavigate()
  const { data: allBooks, status, error, add, remove } = useBooks()

  const [query, setQuery] = useState('')
  const debouncedQuery = useDebouncedValue(query, 150)
  const [genre, setGenre] = useState<string>('All')
  const [availability, setAvailability] = useState<'All' | 'Available' | 'Issued'>('All')

  const [modalOpen, setModalOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const genreOptions = useMemo(() => {
    const set = new Set<string>()
    for (const b of allBooks) set.add((b.genre || 'Other').trim() || 'Other')
    const list = Array.from(set).sort((a, b) => a.localeCompare(b))
    return ['All', ...list]
  }, [allBooks])

  const books = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase()
    let filtered: Book[] = allBooks

    if (genre !== 'All') {
      filtered = filtered.filter((b) => (b.genre || 'Other') === genre)
    }

    // current backend doesn't track availability; keep UI control for future fields
    if (availability !== 'All') {
      filtered = filtered.filter(() => true)
    }

    if (q) {
      filtered = filtered.filter(
        (b) => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q),
      )
    }

    return filtered
  }, [allBooks, debouncedQuery, genre])

  async function handleAdd(input: { title: string; author: string; genre: string; description: string }) {
    setSubmitting(true)
    try {
      await add(input)
    } finally {
      setSubmitting(false)
    }
  }

  async function handleDelete(id: string) {
    const ok = window.confirm('Delete this book?')
    if (!ok) return
    await remove(id)
  }

  return (
    <>
      <div className="pageHeader">
        <div>
          <div className="pageH1">Books Management</div>
          <div className="pageSub">
            Systematic overview and control of the intellectual repository.
          </div>
        </div>
        <button className="primary3d" onClick={() => setModalOpen(true)}>
          + Add New Book
        </button>
      </div>

      <div className="content-card">
        <div className="filtersRow">
          <div className="searchField">
            <span className="icon" aria-hidden="true">
              ⌕
            </span>
            <input
              type="text"
              placeholder="Search by title, author or id…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <select className="selectPill" value={genre} onChange={(e) => setGenre(e.target.value)}>
            {genreOptions.map((g) => (
              <option key={g} value={g}>
                {g === 'All' ? 'All Categories' : g}
              </option>
            ))}
          </select>

          <select
            className="selectPill"
            value={availability}
            onChange={(e) => setAvailability(e.target.value as typeof availability)}
          >
            <option value="All">Availability</option>
            <option value="Available">Available</option>
            <option value="Issued">Issued</option>
          </select>

          <button className="ghostBtn" type="button">
            More Filters
          </button>
        </div>

        {error ? <div className="inline-error">{error}</div> : null}

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Book Details</th>
              <th>Author</th>
              <th>Category</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {status === 'loading' && allBooks.length === 0 ? (
              <tr>
                <td colSpan={6} className="muted">
                  Loading…
                </td>
              </tr>
            ) : books.length === 0 ? (
              <tr>
                <td colSpan={6} className="muted">
                  No books found.
                </td>
              </tr>
            ) : (
              books.map((book) => (
                <tr
                  key={book._id}
                  className="bookRow"
                  onClick={() => navigate(`/books/${book._id}`)}
                  style={{ cursor: 'pointer' }}
                >
                  <td className="mono muted">{book._id.slice(-6).toUpperCase()}</td>
                  <td>
                    <div className="book-cell">
                      <img
                        src="https://cdn-icons-png.flaticon.com/512/29/29302.png"
                        alt=""
                        className="cover"
                      />
                      <div>
                        <div className="book-title">{book.title}</div>
                        <div className="book-desc">{book.description || '—'}</div>
                      </div>
                    </div>
                  </td>

                  <td>{book.author}</td>
                  <td>
                    <span className="badge">{book.genre || 'Other'}</span>
                  </td>
                  <td>
                    <span className="pill ok">Available</span>
                  </td>
                  <td>
                    <div className="rowActions" onClick={(e) => e.stopPropagation()}>
                      <button
                        className="iconBtn"
                        aria-label="View"
                        title="View"
                        onClick={() => navigate(`/books/${book._id}`)}
                      >
                        👁
                      </button>
                      <button
                        className="iconBtn"
                        aria-label="Edit"
                        title="Edit"
                        onClick={() => navigate(`/books/${book._id}`)}
                      >
                        ✎
                      </button>
                      <button
                        className="iconBtn danger"
                        aria-label="Delete book"
                        title="Delete"
                        onClick={() => void handleDelete(book._id)}
                      >
                        🗑
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        <div className="tableFooter">
          <div className="muted">
            Showing 1-{Math.min(books.length, 25)} of {books.length} records
          </div>
          <div className="pager">
            <button className="pagerBtn active">1</button>
            <button className="pagerBtn">2</button>
            <button className="pagerBtn">3</button>
            <select className="selectPill compact" defaultValue="25">
              <option value="25">25</option>
              <option value="50">50</option>
              <option value="100">100</option>
            </select>
          </div>
        </div>
      </div>

      <AddBookModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleAdd}
        submitting={submitting}
      />
    </>
  )
}

