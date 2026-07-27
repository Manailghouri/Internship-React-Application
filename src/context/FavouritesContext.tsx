import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { doc, setDoc, deleteDoc, collection, onSnapshot } from 'firebase/firestore'
import { db } from '../firebase/config'
import { useAuth } from './AuthContext'
import type { Movie } from '../types/omdb'

interface FavouritesContextType {
  favourites: Movie[]
  loadingFavourites: boolean
  addFavourite: (movie: Movie) => Promise<void>
  removeFavourite: (movieId: string) => Promise<void>
  isFavourite: (movieId: string) => boolean
}

const FavouritesContext = createContext<FavouritesContextType | undefined>(undefined)

export function FavouritesProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const [favourites, setFavourites] = useState<Movie[]>([])
  const [loadingFavourites, setLoadingFavourites] = useState(false)

  useEffect(() => {
    if (!user) {
      setFavourites([])
      setLoadingFavourites(false)
      return
    }

    setLoadingFavourites(true)
    const favCollectionRef = collection(db, 'users', user.uid, 'favourites')

    // Listen to firestore updates in real-time
    const unsubscribe = onSnapshot(
      favCollectionRef,
      (snapshot) => {
        const list: Movie[] = []
        snapshot.forEach((doc) => {
          list.push(doc.data() as Movie)
        })
        setFavourites(list)
        setLoadingFavourites(false)
      },
      (error) => {
        console.error('Error fetching favourites:', error)
        setLoadingFavourites(false)
      }
    )

    return unsubscribe
  }, [user])

  async function addFavourite(movie: Movie) {
    if (!user) {
      throw new Error('User must be logged in to add favourites.')
    }
    try {
      const favDocRef = doc(db, 'users', user.uid, 'favourites', movie.imdbID)
      await setDoc(favDocRef, movie)
    } catch (error) {
      console.error('Error adding favourite:', error)
      throw error
    }
  }

  async function removeFavourite(movieId: string) {
    if (!user) {
      throw new Error('User must be logged in to remove favourites.')
    }
    try {
      const favDocRef = doc(db, 'users', user.uid, 'favourites', movieId)
      await deleteDoc(favDocRef)
    } catch (error) {
      console.error('Error removing favourite:', error)
      throw error
    }
  }

  function isFavourite(movieId: string): boolean {
    return favourites.some((movie) => movie.imdbID === movieId)
  }

  return (
    <FavouritesContext.Provider
      value={{ favourites, loadingFavourites, addFavourite, removeFavourite, isFavourite }}
    >
      {children}
    </FavouritesContext.Provider>
  )
}

export function useFavourites() {
  const context = useContext(FavouritesContext)
  if (context === undefined) {
    throw new Error('useFavourites must be used within a FavouritesProvider')
  }
  return context
}
