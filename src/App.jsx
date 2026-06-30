import "./App.css";
import movies from "./data/movies";

function App() {
  return (
    <div className="App">
      <section className="movie-list-section">
        {movies.map((movie, key) => (
          <article className="movie-card" key={key}>
            <div className="movie-card__poster">
              <img src={movie.image} alt={movie.title} />
              <span className="movie-card__rating">
                <span className="movie-card__star">★</span>
                {movie.imdbRating}
              </span>
            </div>

            <div className="movie-card__body">
              <h2 className="movie-card__title">{movie.title}</h2>

              <div className="movie-card__meta">
                <span className="movie-card__year">{movie.year}</span>
                <span className="movie-card__dot">•</span>
                <span className="movie-card__runtime">{movie.runtime}</span>
              </div>

              <p className="movie-card__director">
                Director: {movie.director}
              </p>

              <ul className="movie-card__genres">
                {movie.genres.map((genre, index) => (
                  <li className="movie-card__genre" key={index}>
                    {genre}
                  </li>
                ))}
              </ul>

              <div className="movie-card__votes">
                <span className="movie-card__star">★</span>
                {movie.imdbRating} ({movie.imdbVotes} votes)
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

export default App;
