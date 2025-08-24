import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchMovies, deleteMovie } from "../features/moviesSlice";
import MovieForm from "../components/MovieForm";
import MovieItem from "../components/MovieItem";

export default function Movies() {
  const dispatch = useDispatch();
  const { movies, loading, error } = useSelector((s) => s.movies);

  useEffect(() => {
    dispatch(fetchMovies());
  }, [dispatch]);

  return (
    <div style={{ maxWidth: 600, margin: "20px auto" }}>
      <h2>🎬 Movie Explorer</h2>
      <MovieForm />

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div>
        {movies.map((movie) => (
          <MovieItem key={movie.id} movie={movie} onDelete={() => dispatch(deleteMovie(movie.id))} />
        ))}
      </div>
    </div>
  );
}
