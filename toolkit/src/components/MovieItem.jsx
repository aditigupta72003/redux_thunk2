import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { updateMovie } from "../features/moviesSlice";

export default function MovieItem({ movie, onDelete }) {
  const dispatch = useDispatch();
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(movie.title);
  const [genre, setGenre] = useState(movie.genre);
  const [rating, setRating] = useState(movie.rating);

  const handleSave = () => {
    dispatch(updateMovie({ id: movie.id, title, genre, rating: parseFloat(rating) }));
    setEditing(false);
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: 10, marginBottom: 10 }}>
      {editing ? (
        <>
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
          <input value={genre} onChange={(e) => setGenre(e.target.value)} />
          <input type="number" step="0.1" value={rating} onChange={(e) => setRating(e.target.value)} />
          <button onClick={handleSave}>Save</button>
          <button onClick={() => setEditing(false)}>Cancel</button>
        </>
      ) : (
        <>
          <h4>{movie.title}</h4>
          <p>{movie.genre} | ⭐ {movie.rating}</p>
          <button onClick={() => setEditing(true)}>Edit</button>
          <button onClick={onDelete}>Delete</button>
        </>
      )}
    </div>
  );
}
