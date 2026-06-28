import "./App.css";
import movies from "./data/movies";
import teams from "./data/teams";

function App() {
  return (
    <div className="App">
      {/* ===== Movie List Section ===== */}
      <h1 className="section-title">Movie List Section</h1>
      <section className="movie-list-section">
        {movies.map((movie) => (
          <div className="movie-card" key={movie.title}>
            <img
              className="movie-image"
              src={movie.image}
              alt={movie.title}
            />
            <div className="movie-info">
              <p className="movie-title">Title: {movie.title}</p>
              <p>Year: {movie.year}</p>
              <p>Runtime: {movie.runtime}</p>
              <p className="movie-genres">
                Genres:{" "}
                {movie.genres.map((genre) => (
                  <span className="genre-badge" key={genre}>
                    {genre}
                  </span>
                ))}
              </p>
              <p>IMDB Ratings: {movie.imdbRating}</p>
              <p>IMDB Votes: {movie.imdbVotes}</p>
            </div>
          </div>
        ))}
      </section>

      {/* ===== Team List Section ===== */}
      <h1 className="section-title">Team List Section</h1>
      <section className="team-list-section">
        {teams.map((team) => (
          <div className="team-group" key={team.id}>
            <div className="team-card">
              {team.name} Team ({team.id})
            </div>
            {team.children.map((child) => (
              <div className="team-card team-card-child" key={child.id}>
                {child.name} Team ({child.id})
              </div>
            ))}
          </div>
        ))}
      </section>
    </div>
  );
}

export default App;