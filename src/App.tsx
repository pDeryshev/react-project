import React, { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { FavoritesProvider } from "./context/FavoritesContext";
import Header from "./components/Header";
import Footer from "./components/Footer";

const LazyHomePage = lazy(() => import("./pages/Home"));
const LazyGenresPage = lazy(() => import("./pages/Genres"));
const LazyGenreMoviesPage = lazy(() => import("./pages/GenreMovies"));
const LazyMovieDetailsPage = lazy(() => import("./pages/MovieDetails"));
const LazyAccountPage = lazy(() => import("./pages/Account"));

const App: React.FC = () => {
  return (
    <AuthProvider>
      <FavoritesProvider>
        <Router>
          <div className="App">
            <Header />
            <main>
              <Suspense fallback={<div>Loading...</div>}>
                <Routes>
                  <Route path="/" element={<LazyHomePage />} />
                  <Route path="/genres" element={<LazyGenresPage />} />
                  <Route path="/genre/:genre" element={<LazyGenreMoviesPage />} />
                  <Route path="/movie/:id" element={<LazyMovieDetailsPage />} />
                  <Route path="/account" element={<LazyAccountPage />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
          </div>
        </Router>
      </FavoritesProvider>
    </AuthProvider>
  );
};

export default App;