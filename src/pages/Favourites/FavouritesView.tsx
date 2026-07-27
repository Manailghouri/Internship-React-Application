import { useFavourites } from '../../context/FavouritesContext'
import MovieCard from '../../components/MovieCard/MovieCard'
import './FavouritesView.css'

function FavouritesView() {
  const { favourites, loadingFavourites } = useFavourites()

  if (loadingFavourites) {
    return (
      <div className="favourites-container">
        <h1 className="favourites-title">My Favourites</h1>
        <ul className="favourites-grid">
          {Array.from({ length: 4 }).map((_, i) => (
            <li key={i} className="favourites-grid__item">
              <div className="card-skeleton">
                <div className="card-skeleton__poster"></div>
                <div className="card-skeleton__title"></div>
                <div className="card-skeleton__meta"></div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  return (
    <div className="favourites-container">
      <h1 className="favourites-title">My Favourites</h1>

      {favourites.length === 0 ? (
        <div className="favourites-empty-state">
          <svg
            className="favourites-empty-state__icon"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          </svg>
          <h2 className="favourites-empty-state__title">No Favourites Yet</h2>
          <p className="favourites-empty-state__subtitle">
            Explore movies on the Home page and click the heart icon to save your favourites!
          </p>
        </div>
      ) : (
        <ul className="favourites-grid">
          {favourites.map((movie) => (
            <li key={movie.imdbID} className="favourites-grid__item">
              <MovieCard movie={movie} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default FavouritesView
