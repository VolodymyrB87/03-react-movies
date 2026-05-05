import { useState } from "react";
import SearchBar from "../SearchBar/SearchBar";
import type { Movie } from "../../types/movie";
import fetchMovies from "../../services/movieService";
import MovieGrid from "../MovieGrid/MovieGrid";
import MovieModal from "../MovieModal/MovieModal";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import toast, { Toaster } from "react-hot-toast";

export default function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [selected, setSelected] = useState<Movie | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [isError, setIsError] = useState(false);

  const handleSearch = async (query: string) => {
    try {
      setLoading(true);
      setIsError(false);
      setMovies([]);
      const moviesFromBack = await fetchMovies(query);
      if (moviesFromBack.length === 0) {
        toast("No movies found for your request.");
        return;
      }
      setMovies(moviesFromBack);
    } catch {
      setIsError(true);
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <Toaster />
      <SearchBar onSubmit={handleSearch} />
      {loading && <Loader />}
      {isError ? (
        <ErrorMessage />
      ) : (
        <MovieGrid onSelect={(movie) => setSelected(movie)} movies={movies} />
      )}
      {selected && (
        <MovieModal onClose={() => setSelected(null)} movie={selected} />
      )}
    </>
  );
}
