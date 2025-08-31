import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

const Home = lazy(() => import("./components/pages/Home/Home"));
const Movies = lazy(() => import("./components/pages/Movies/Movies"));
const MovieDetails = lazy(() => import("./components/pages/MovieDetails/MovieDetails"));
const Cast = lazy(() => import("./components/pages/Cast/Cast"));
const Reviews = lazy(() => import("./components/pages/Reviews/Reviews"));

export default function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/movies/:movieId" element={<MovieDetails />}>
          <Route path="cast" element={<Cast />} />
          <Route path="reviews" element={<Reviews />} />
        </Route>
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Suspense>
  );
}
