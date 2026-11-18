import { useState, useEffect } from 'react'
import { getBooks } from './api.js'
import CategoryDropdown from './CategoryDropdown.jsx'

// Pagina de cărți
function BooksPage() {
  const [books, setBooks] = useState([])
  const [error, setError] = useState('')
  const [category, setCategory] = useState('') // '' = toate categoriile

  useEffect(() => {
    getBooks()
      .then(setBooks)
      .catch(() => setError('Nu m-am putut conecta la server. Pornește backend-ul.'))
  }, [])

  // Categoriile apar în ordinea în care sunt în baza de date, fără repetiții
  const categories = [...new Set(books.map((book) => book.category).filter(Boolean))]
  const shown = category ? books.filter((book) => book.category === category) : books

  return (
    <section className="page glass">
      <div className="page-toolbar">
        <CategoryDropdown options={categories} value={category} onChange={setCategory} />
      </div>
      <h1 className="page-title">Cărți</h1>
      <p className="page-subtitle">Lecturi care te pot ajuta să te înțelegi mai bine.</p>

      {error && <p className="error">{error}</p>}
      {!error && books.length === 0 && <p className="empty">Încă nu sunt cărți adăugate.</p>}

      <div className="cards">
        {shown.map((book) => (
          <article key={book.id} className="card">
            <h3>{book.title}</h3>
            <p className="muted">{book.author}</p>
            {book.category && <p className="tag">{book.category}</p>}
            <p>{book.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default BooksPage
