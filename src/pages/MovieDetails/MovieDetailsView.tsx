import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getMovieDetails } from '../../services/omdbMovieService'
import { useFavourites } from '../../context/FavouritesContext'
import { useAuth } from '../../context/AuthContext'
import type { MovieDetail } from '../../types/omdb'
import './MovieDetailsView.css'

function MovieDetailsView() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { isFavourite, addFavourite, removeFavourite } = useFavourites()

  const [movie, setMovie] = useState<MovieDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return

    let cancelled = false

    async function loadMovieDetails() {
      if (!id) return
      setLoading(true)
      setError(null)
      try {
        const details = await getMovieDetails(id)
        if (!cancelled) {
          setMovie(details)
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load movie details.')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadMovieDetails()

    return () => {
      cancelled = true
    }
  }, [id])

  if (loading) {
    return (
      <div className="details-container details-container--loading">
        <div className="skeleton-backdrop"></div>
        <div className="details-content details-content--skeleton">
          <div className="skeleton-poster"></div>
          <div className="skeleton-info">
            <div className="skeleton-title"></div>
            <div className="skeleton-meta"></div>
            <div className="skeleton-plot"></div>
            <div className="skeleton-rows">
              <div className="skeleton-row"></div>
              <div className="skeleton-row"></div>
              <div className="skeleton-row"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !movie) {
    return (
      <div className="details-container details-container--error">
        <div className="error-card">
          <svg
            className="error-card__icon"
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
          <h2 className="error-card__title">Error Loading Movie</h2>
          <p className="error-card__message">{error || 'Movie details not found.'}</p>
          <button className="error-card__back-btn" onClick={() => navigate(-1)}>
            Go Back
          </button>
        </div>
      </div>
    )
  }

  const isFav = id ? isFavourite(id) : false

  async function handleFavouriteToggle() {
    if (!movie) return
    if (!user) {
      navigate('/login')
      return
    }

    try {
      if (isFav && id) {
        await removeFavourite(id)
      } else {
        await addFavourite({
          Title: movie.Title,
          Year: movie.Year,
          imdbID: movie.imdbID,
          Type: movie.Type,
          Poster: movie.Poster,
        })
      }
    } catch (err) {
      console.error('Failed to update favourite:', err)
    }
  }

  return (
    <div className="details-container">
      {/* Background Blur Poster */}
      {movie.Poster !== 'N/A' && (
        <div
          className="details-backdrop"
          style={{ backgroundImage: `url(${movie.Poster})` }}
        ></div>
      )}
      <div className="details-backdrop-overlay"></div>

      <button className="details-back-btn" onClick={() => navigate(-1)} aria-label="Go back">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="19" y1="12" x2="5" y2="12" />
          <polyline points="12 19 5 12 12 5" />
        </svg>
        <span>Back</span>
      </button>

      <div className="details-content">
        <div className="details-poster-section">
          {movie.Poster !== 'N/A' ? (
            <img className="details-poster" src={movie.Poster} alt={`${movie.Title} Poster`} />
          ) : (
            <div className="details-poster-placeholder">
              <span>No Poster Available</span>
            </div>
          )}
        </div>

        <div className="details-info-section">
          <div className="details-header-tags">
            <span className="details-tag details-tag--type">{movie.Type}</span>
            <span className="details-tag details-tag--rated">{movie.Rated}</span>
          </div>

          <h1 className="details-title">{movie.Title}</h1>

          <div className="details-meta">
            <span className="details-meta-item">{movie.Year}</span>
            <span className="details-meta-divider">•</span>
            <span className="details-meta-item">{movie.Runtime}</span>
            <span className="details-meta-divider">•</span>
            <span className="details-meta-item">{movie.Released}</span>
          </div>

          <div className="details-rating-section">
            <div className="details-imdb-rating">
              <svg
                className="details-star-icon"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="#f5c518"
                stroke="#f5c518"
                strokeWidth="1"
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              <span className="details-rating-value">{movie.imdbRating}</span>
              <span className="details-rating-scale">/10</span>
              <span className="details-rating-votes">({movie.imdbVotes} votes)</span>
            </div>

            <button
              onClick={handleFavouriteToggle}
              className={`details-fav-btn ${isFav ? 'details-fav-btn--active' : ''}`}
            >
              <svg
                className="details-fav-icon"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill={isFav ? 'currentColor' : 'none'}
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
              <span>{isFav ? 'Remove Favourites' : 'Add Favourites'}</span>
            </button>
          </div>

          <div className="details-block">
            <h2 className="details-block-title">Plot Summary</h2>
            <p className="details-plot">{movie.Plot}</p>
          </div>

          <div className="details-block">
            <h2 className="details-block-title">Cast & Crew</h2>
            <div className="details-crew-grid">
              <div className="details-crew-item">
                <span className="details-crew-label">Director</span>
                <span className="details-crew-val">{movie.Director}</span>
              </div>
              <div className="details-crew-item">
                <span className="details-crew-label">Actors</span>
                <span className="details-crew-val">{movie.Actors}</span>
              </div>
              <div className="details-crew-item">
                <span className="details-crew-label">Genre</span>
                <span className="details-crew-val">{movie.Genre}</span>
              </div>
              {movie.Awards !== 'N/A' && (
                <div className="details-crew-item details-crew-item--full">
                  <span className="details-crew-label">Awards</span>
                  <span className="details-crew-val details-crew-val--awards">
                    <svg
                      className="details-award-icon"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="8" r="7" />
                      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                    </svg>
                    {movie.Awards}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MovieDetailsView
