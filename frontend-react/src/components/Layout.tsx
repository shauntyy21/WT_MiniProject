import type { ReactNode } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

export function Layout({ children }: { children: ReactNode }) {
  const location = useLocation()
  const title =
    location.pathname.startsWith('/dashboard')
      ? 'Dashboard'
      : location.pathname.startsWith('/books/')
        ? 'Book Details'
        : location.pathname.startsWith('/books')
          ? 'Books Management'
          : 'Library'

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="sidebarBrand">
          <div className="brandMark">📚</div>
          <div className="brandText">Library System</div>
        </div>

        <div className="sidebarProfile">
          <div className="avatar">JA</div>
          <div className="profileMeta">
            <div className="profileName">Julian Archivist</div>
            <div className="profileRole">Head Curator</div>
          </div>
        </div>

        <nav className="nav">
          <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'active' : undefined)}>
            Dashboard
          </NavLink>
          <NavLink
            to="/books"
            className={({ isActive }) =>
              isActive || location.pathname.startsWith('/books/') ? 'active' : undefined
            }
          >
            Books
          </NavLink>
        </nav>
      </aside>

      <main className="main">
        <div className="topbar">
          <div className="topbarSearch">
            <span className="icon" aria-hidden="true">
              ⌕
            </span>
            <input placeholder="Search books, authors, or genres…" />
          </div>
          <div className="topbarRight">
            <div className="topbarMeta">{new Date().toLocaleDateString()}</div>
            <button className="iconBtn" aria-label="Notifications" title="Notifications">
              🔔
            </button>
          </div>
        </div>

        <div className="page">
          <div className="pageTitle">{title}</div>
          {children}
        </div>
      </main>
    </div>
  )
}

