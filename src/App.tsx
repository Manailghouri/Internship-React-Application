import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import FavouritesView from './pages/Favourites/FavouritesView'
import HomeView from './pages/Home/HomeView'
import LoginView from './pages/Login/LoginView'
import RegisterView from './pages/Register/RegisterView'
import MovieDetailsView from './pages/MovieDetails/MovieDetailsView'
import { AuthProvider } from './context/AuthContext'
import { FavouritesProvider } from './context/FavouritesContext'
import { ProtectedRoute } from './components/ProtectedRoute/ProtectedRoute'

function App() {
  return (
    <AuthProvider>
      <FavouritesProvider>
        <BrowserRouter>
          <Header />
          <Routes>
            <Route path="/" element={<HomeView />} />
            <Route path="/login" element={<LoginView />} />
            <Route path="/register" element={<RegisterView />} />
            <Route path="/movie/:id" element={<MovieDetailsView />} />
            <Route
              path="/favourites"
              element={
                <ProtectedRoute>
                  <FavouritesView />
                </ProtectedRoute>
              }
            />
          </Routes>
        </BrowserRouter>
      </FavouritesProvider>
    </AuthProvider>
  )
}

export default App
