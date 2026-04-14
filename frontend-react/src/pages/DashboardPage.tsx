import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useBooks } from '../hooks/useBooks'

export function DashboardPage() {
  const navigate = useNavigate()
  const { data: books, status, error } = useBooks()

  const genreStats = useMemo(() => {
    const map: Record<string, number> = {}
    for (const b of books) {
      const genre = b.genre || 'Other'
      map[genre] = (map[genre] || 0) + 1
    }
    return Object.entries(map).sort((a, b) => a[0].localeCompare(b[0]))
  }, [books])

  const featured = useMemo(() => books.slice(0, 5), [books])

  return (
    <>
      <div className="dashHeader">
        <div>
          <div className="pageH1">Curatorial Overview</div>
          <div className="pageSub">Visual dashboard for your library archive.</div>
        </div>
        <div className="dashActions">
          <button className="ghostBtn">Export CSV</button>
          <button className="primary3d" onClick={() => navigate('/books')}>
            Manage Books
          </button>
        </div>
      </div>

      {error ? <div className="inline-error">{error}</div> : null}

      <div className="dashStats">
        <div className="stat3d blue">
          <div className="statLabel">Total Books</div>
          <div className="statValue">{status === 'loading' ? '…' : books.length}</div>
          <div className="statHint">Across all categories</div>
        </div>
        <div className="stat3d amber">
          <div className="statLabel">Featured</div>
          <div className="statValue">{status === 'loading' ? '…' : featured.length}</div>
          <div className="statHint">Top records shown below</div>
        </div>
        <div className="stat3d green">
          <div className="statLabel">Categories</div>
          <div className="statValue">{status === 'loading' ? '…' : genreStats.length}</div>
          <div className="statHint">Genre distribution</div>
        </div>
        <div className="stat3d dark">
          <div className="statLabel">Archival Score</div>
          <div className="statValue">{status === 'loading' ? '…' : '94%'}</div>
          <div className="statHint">UI metric (demo)</div>
        </div>
      </div>

      <div className="dashGrid">
        <div className="content-card dashCard">
          <div className="cardHeader">
            <div>
              <div className="cardTitle">Circulation Stream</div>
              <div className="cardSub">Quick view of recent items (from your DB)</div>
            </div>
            <button className="ghostBtn" onClick={() => navigate('/books')}>
              View all
            </button>
          </div>

          <table>
            <thead>
              <tr>
                <th>Borrower</th>
                <th>Archival_Item</th>
                <th>Status</th>
                <th>Act</th>
              </tr>
            </thead>
            <tbody>
              {status === 'loading' && featured.length === 0 ? (
                <tr>
                  <td colSpan={4} className="muted">
                    Loading…
                  </td>
                </tr>
              ) : featured.length === 0 ? (
                <tr>
                  <td colSpan={4} className="muted">
                    No books yet.
                  </td>
                </tr>
              ) : (
                featured.map((b) => (
                  <tr key={b._id} className="bookRow" onClick={() => navigate(`/books/${b._id}`)}>
                    <td>
                      <div className="borrowerCell">
                        <div className="miniAvatar">{b.author.slice(0, 1).toUpperCase()}</div>
                        <div>
                          <div className="borrowerName">{b.author}</div>
                          <div className="muted mono">{b._id.slice(-6).toUpperCase()}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="bookRef">
                        <div className="bookRefTitle">{b.title}</div>
                        <div className="muted">{b.genre || 'Other'}</div>
                      </div>
                    </td>
                    <td>
                      <span className="pill ok">Available</span>
                    </td>
                    <td>
                      <button className="iconBtn" onClick={(e) => { e.stopPropagation(); navigate(`/books/${b._id}`) }}>
                        →
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="dashRight">
          <div className="efficiencyCard">
            <div className="effTop">
              <div className="effTitle">Archival Efficiency</div>
              <div className="effBolt">⚡</div>
            </div>
            <div className="effValue">94%</div>
            <div className="effSub">
              Hover the cards for 3D depth. This panel is UI-only and does not change DB logic.
            </div>
            <div className="effBars">
              <div className="bar">
                <div className="barFill" style={{ width: '72%' }} />
              </div>
              <div className="bar">
                <div className="barFill" style={{ width: '48%' }} />
              </div>
            </div>
          </div>

          <div className="content-card dashCard">
            <div className="cardHeader">
              <div>
                <div className="cardTitle">Books by Genre</div>
                <div className="cardSub">Live counts from MongoDB</div>
              </div>
            </div>
            <div className="genre-grid">
              {status === 'loading' && books.length === 0 ? (
                <div className="muted">Loading…</div>
              ) : genreStats.length === 0 ? (
                <div className="muted">No books yet.</div>
              ) : (
                genreStats.map(([genre, count]) => (
                  <div key={genre} className="genre-card hover3d">
                    <h3>{genre}</h3>
                    <p>{count} books</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

