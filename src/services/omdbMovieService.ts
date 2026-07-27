/**
 * This file will contain communication with the OMDb API.
 */

import type { Movie, MovieDetail, OmdbSearchResponse } from '../types/omdb'

const API_URL = 'https://www.omdbapi.com/'

export async function searchMovies(query: string): Promise<Movie[]> {
  const apiKey = import.meta.env.VITE_OMDB_API_KEY

  if (!apiKey) {
    throw new Error('OMDb API key is missing. Set VITE_OMDB_API_KEY in your environment.')
  }

  const url = `${API_URL}?apikey=${encodeURIComponent(apiKey)}&s=${encodeURIComponent(query)}`

  let response: Response

  try {
    response = await fetch(url)
  } catch {
    throw new Error('Failed to reach the OMDb API. Check your network connection and try again.')
  }

  if (!response.ok) {
    throw new Error(`OMDb API request failed with status ${response.status}.`)
  }

  const data: OmdbSearchResponse = await response.json()

  if (data.Response === 'False') {
    throw new Error(data.Error ?? 'OMDb returned an unsuccessful response.')
  }

  return data.Search ?? []
}

export async function getMovieDetails(id: string): Promise<MovieDetail> {
  const apiKey = import.meta.env.VITE_OMDB_API_KEY

  if (!apiKey) {
    throw new Error('OMDb API key is missing. Set VITE_OMDB_API_KEY in your environment.')
  }

  const url = `${API_URL}?apikey=${encodeURIComponent(apiKey)}&i=${encodeURIComponent(id)}&plot=full`

  let response: Response

  try {
    response = await fetch(url)
  } catch {
    throw new Error('Failed to reach the OMDb API. Check your network connection and try again.')
  }

  if (!response.ok) {
    throw new Error(`OMDb API request failed with status ${response.status}.`)
  }

  const data = await response.json()

  if (data.Response === 'False') {
    throw new Error(data.Error ?? 'OMDb returned an unsuccessful response.')
  }

  return data as MovieDetail
}

