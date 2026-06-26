import "./App.css";
import MovieList from "./components/MovieList";
import TeamList from "./components/TeamList";

function App() {
  return (
    <div className="App">
     <div className="content-wrapper">
        <MovieList />
        <TeamList />
     </div>
    </div>
  );
}

export default App;
