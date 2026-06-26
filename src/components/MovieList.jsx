import movies from "../data/movies";

function MovieList() {
  return (
    <div className="left">
      <h1 className="section-title">Movie List Section</h1>
        <section className="movie-list-section">
        {movies.map((movie) => (
          <div className="movie-card" key={movie.title}>
            <img src={movie.image} width={102} height={100} style={{borderRadius: 10}} />
            <div className="movie-info">
              <p>Title: {movie.title}</p>
              <p>Year: {movie.year}</p>
              <p>Runtime: {movie.runtime}</p>
              <p>Genres: {movie.genres.map((genre) => (
                <span key={genre} className="genre-badge">{genre}</span>
              ))}</p>
              <p>IMDB Ratings: {movie.imdbRating}</p>
              <p>IMDB Votes:{movie.imdbVotes}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

export default MovieList;