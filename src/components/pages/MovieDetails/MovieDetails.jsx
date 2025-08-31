import { useEffect, useState } from "react";
import { useParams, Link, Outlet } from "react-router-dom";
import { getMovieDetails } from "../../services/api";
import styles from "./MovieDetails.module.css";

function MovieDetails() {
  const { movieId } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    getMovieDetails(movieId).then(setMovie);
  }, [movieId]);

  if (!movie) return <p>Loading...</p>;

  return (
    <div className={styles.container}>
      <h1>{movie.title}</h1>
      <p>{movie.overview}</p>
      <p><strong>Release:</strong> {movie.release_date}</p>
      <p><strong>Rating:</strong> {movie.vote_average}</p>

      <nav className={styles.nav}>
        <Link to="cast">Cast</Link> |{" "}
        <Link to="reviews">Reviews</Link>
      </nav>

      <Outlet />
    </div>
  );
}

export default MovieDetails;
