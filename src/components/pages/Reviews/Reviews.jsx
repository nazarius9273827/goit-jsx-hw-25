import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieReviews } from "../../services/api";
import styles from "./Reviews.module.css";

function Reviews() {
  const { movieId } = useParams();
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    getMovieReviews(movieId).then(data => setReviews(data.results));
  }, [movieId]);

  if (!reviews.length) return <p>No reviews available</p>;

  return (
    <div className={styles.container}>
      <h2>Reviews</h2>
      <ul className={styles.list}>
        {reviews.map(r => (
          <li key={r.id} className={styles.item}>
            <p><strong>{r.author}</strong></p>
            <p>{r.content}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Reviews;
