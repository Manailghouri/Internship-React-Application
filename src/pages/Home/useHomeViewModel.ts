import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getMovies, initialMovies } from './HomeModel'
import type { Movie } from '../../types/omdb'

export function useHomeViewModel() {
  const [searchParams, setSearchParams] = useSearchParams()
  const sParam = searchParams.get('s') || ''

  const [query, setQuery] = useState(sParam)
  const [movies, setMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Sync internal query input value when sParam changes
  useEffect(() => {
    setQuery(sParam)
  }, [sParam])

  useEffect(() => {
    let cancelled = false

    async function loadMovies() {
      setLoading(true)
      setError(null)

      try {
        if (sParam.trim().length > 0) {
          const results = await getMovies(sParam.trim())
          if (!cancelled) {
            setMovies(results)
          }
        } else {
          const results = await initialMovies()
          if (!cancelled) {
            setMovies(results)
          }
        }
      } catch (err) {
        if (!cancelled) {
          const message =
            err instanceof Error
              ? err.message
              : 'Something went wrong while loading movies.'
          setMovies([]) // Clear old list on search errors
          setError(message)
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadMovies()

    return () => {
      cancelled = true
    }
  }, [sParam])

  function handleSearch() {
    const cleanedQuery = query.trim()
    if (cleanedQuery) {
      setSearchParams({ s: cleanedQuery })
    } else {
      setSearchParams({})
    }
  }

  return {
    query,
    setQuery,
    movies,
    loading,
    error,
    handleSearch,
  }
}
