import { useNavigate } from 'react-router-dom'
import { useFavourites } from '../../context/FavouritesContext'
import { useAuth } from '../../context/AuthContext'
import type { Movie } from '../../types/omdb'
import './MovieCard.css'

interface MovieCardProps {
  movie: Movie
}

function MovieCard({ movie }: MovieCardProps) {
  const { Title, Year, Poster, Type, imdbID } = movie
  const navigate = useNavigate()
  const { user } = useAuth()
  const { isFavourite, addFavourite, removeFavourite } = useFavourites()

  const isFav = isFavourite(imdbID)

  async function handleFavouriteClick(e: React.MouseEvent) {
    e.stopPropagation() // Prevent navigating to the details page

    if (!user) {
      navigate('/login')
      return
    }

    try {
      if (isFav) {
        await removeFavourite(imdbID)
      } else {
        await addFavourite(movie)
      }
    } catch (err) {
      console.error('Failed to update favourite:', err)
    }
  }

  function handleCardClick() {
    navigate(`/movie/${imdbID}`)
  }

  return (
    <div className="movie-card" onClick={handleCardClick} role="button" tabIndex={0}>
      <div className="movie-card__poster-wrapper">
        {Poster !== 'N/A' ? (
          <img className="movie-card__poster" src={Poster} alt={`${Title} poster`} />
        ) : (
          <div className="movie-card__poster-placeholder">
            <span>No Poster Available</span>
          </div>
        )}
        <button
          className={`movie-card__favourite-btn ${isFav ? 'movie-card__favourite-btn--active' : ''}`}
          aria-label={isFav ? 'Remove from favourites' : 'Add to favourites'}
          type="button"
          onClick={handleFavouriteClick}
        >
          <svg
            className="movie-card__favourite-icon"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill={isFav ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          </svg>
        </button>
      </div>
      <div className="movie-card__info">
        <span className="movie-card__type">{Type}</span>
        <h3 className="movie-card__title" title={Title}>
          {Title}
        </h3>
        <span className="movie-card__year">{Year}</span>
      </div>
    </div>
  )
}

export default MovieCard
