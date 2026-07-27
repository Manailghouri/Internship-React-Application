import { searchMovies } from '../../services/omdbMovieService'
import type { Movie } from '../../types/omdb'

const SEED_KEYWORDS = [
  'Batman',
  'Avengers',
  'Harry Potter',
  'Star Wars',
  'Spider-Man',
  'Marvel',
  'Disney',
  'Matrix',
  'Lord of the Rings',
  'Fast',
  'Mission Impossible',
  'Pixar',
  'Horror',
  'Comedy',
  'Action',
] as const

const INITIAL_MOVIE_COUNT = 20
const KEYWORDS_PER_BATCH = 5

function shuffle<T>(items: T[]): T[] {
  const shuffled = [...items]

  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }

  return shuffled
}

export async function initialMovies(): Promise<Movie[]> {
  const shuffledKeywords = shuffle([...SEED_KEYWORDS])
  const uniqueMovies = new Map<string, Movie>()
  let keywordIndex = 0

  while (uniqueMovies.size < INITIAL_MOVIE_COUNT && keywordIndex < shuffledKeywords.length) {
    const batch = shuffledKeywords.slice(keywordIndex, keywordIndex + KEYWORDS_PER_BATCH)
    keywordIndex += batch.length

    const batchResults = await Promise.allSettled(batch.map((keyword) => searchMovies(keyword)))

    for (const result of batchResults) {
      if (result.status !== 'fulfilled') {
        continue
      }

      for (const movie of result.value) {
        if (!uniqueMovies.has(movie.imdbID)) {
          uniqueMovies.set(movie.imdbID, movie)
        }
      }
    }
  }

  if (uniqueMovies.size === 0) {
    throw new Error(
      'Unable to load movies. Check that VITE_OMDB_API_KEY is set to a valid OMDb API key.',
    )
  }

  return shuffle(Array.from(uniqueMovies.values())).slice(0, INITIAL_MOVIE_COUNT)
}

export async function getMovies(query: string): Promise<Movie[]> {
  const cleanedQuery = query.trim()

  if (cleanedQuery.length < 2) {
    throw new Error('Search query must be at least 2 characters.')
  }

  return searchMovies(cleanedQuery)
}
