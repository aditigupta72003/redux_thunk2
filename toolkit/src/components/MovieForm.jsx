import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addMovie } from "../features/moviesSlice";

export default function MovieForm() {
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [rating, setRating] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !genre || !rating) return;
    dispatch(addMovie({ title, genre, rating: parseFloat(rating) }));
    setTitle("");
    setGenre("");
    setRating("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
      <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <input placeholder="Genre" value={genre} onChange={(e) => setGenre(e.target.value)} />
      <input placeholder="Rating" type="number" step="0.1" value={rating} onChange={(e) => setRating(e.target.value)} />
      <button type="submit">Add Movie</button>
    </form>
  );
}
