import type { FormEvent } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import MovieCard from '../../components/MovieCard/MovieCard'
import { useHomeViewModel } from './useHomeViewModel'
import './HomeView.css'

function HomeView() {
  const { query, setQuery, movies, loading, error, handleSearch } = useHomeViewModel()
  const [searchParams] = useSearchParams()
  const sParam = searchParams.get('s') || ''
  const navigate = useNavigate()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    handleSearch()
  }

  const isSearching = sParam.trim().length > 0

  return (
    <main className="home-container">
      {/* Hero Banner Section (only visible when not searching) */}
      {!isSearching && (
        <section className="hero-banner">
          <div className="hero-banner__image-overlay"></div>
          <div className="hero-banner__content">
            <span className="hero-banner__tag">FEATURED</span>
            <h1 className="hero-banner__title">The Dark Knight</h1>
            <p className="hero-banner__description">
              When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman
              must accept one of the greatest psychological and physical tests of his ability to fight injustice.
            </p>
            <div className="hero-banner__actions">
              <button
                className="hero-banner__btn hero-banner__btn--primary"
                onClick={() => navigate('/movie/tt0468569')}
              >
                <svg
                  className="hero-banner__btn-icon"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                <span>Watch Details</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Search Input Section */}
      <section className="search-section">
        <form className="home-search-form" onSubmit={handleSubmit}>
          <div className="home-search-form__input-wrapper">
            <svg
              className="home-search-form__search-icon"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="search"
              className="home-search-form__input"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search for movies, TV shows, and more..."
              aria-label="Search movies"
            />
          </div>
          <button type="submit" className="home-search-form__button">
            Search
          </button>
        </form>
      </section>

      {/* Main Content Area */}
      <section className="movies-section">
        <h2 className="movies-section__title">
          {isSearching ? `Search Results for "${sParam}"` : 'Trending Now'}
        </h2>

        {/* Loading Skeletons */}
        {loading && (
          <ul className="movies-grid">
            {Array.from({ length: 8 }).map((_, i) => (
              <li key={i} className="movies-grid__item">
                <div className="card-skeleton">
                  <div className="card-skeleton__poster"></div>
                  <div className="card-skeleton__title"></div>
                  <div className="card-skeleton__meta"></div>
                </div>
              </li>
            ))}
          </ul>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="home-error" role="alert">
            <svg
              className="home-error__icon"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <p className="home-error__msg">{error}</p>
          </div>
        )}

        {/* Empty Search State */}
        {!loading && !error && movies.length === 0 && (
          <div className="home-empty-state">
            <svg
              className="home-empty-state__icon"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
              <line x1="7" y1="2" x2="7" y2="22" />
              <line x1="17" y1="2" x2="17" y2="22" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <line x1="2" y1="7" x2="7" y2="7" />
              <line x1="2" y1="17" x2="7" y2="17" />
              <line x1="17" y1="17" x2="22" y2="17" />
              <line x1="17" y1="7" x2="22" y2="7" />
            </svg>
            <h3 className="home-empty-state__title">No Movies Found</h3>
            <p className="home-empty-state__subtitle">
              Try adjusting your search terms or look up another keyword.
            </p>
          </div>
        )}

        {/* Movies Grid */}
        {!loading && !error && movies.length > 0 && (
          <ul className="movies-grid">
            {movies.map((movie) => (
              <li key={movie.imdbID} className="movies-grid__item">
                <MovieCard movie={movie} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}

export default HomeView
