import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";
import MovieDetails from "./components/MovieDetails";

const API_KEY = "889b3c86"; 

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(false);

  const searchMovies = async (query) => {

    if(!query.trim()){
      setMovies([]);
      setSelectedMovie(null);
    }
    try {
      setLoading(true);

      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${"889b3c86"}&s=${query}`
      );

      const data = await res.json();
      console.log(data);

      if (data.Response === "True") {
        setMovies(data.Search);
      } else {
        setMovies([]);
      }

    } catch (error) {
      console.log("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const getMovieDetails = async (id) => {
    const res = await fetch(
      `https://www.omdbapi.com/?apikey=${"889b3c86"}&i=${id}&plot=full`
    );
    const data = await res.json();
    console.log("FULL DATA",data);
    setSelectedMovie(data);
  };

  useEffect(() => {
    searchMovies("Avengers"); 
  }, []);

  return (
    <div className="app">
      <h1>🎬 Movie Search App</h1>

      <SearchBar onSearch={searchMovies} />
    
      {loading && <p>Loading...</p>}

      <MovieList movies={movies} onSelect={getMovieDetails} />

      {selectedMovie && (
         <MovieDetails
             movie={selectedMovie}
             onClose={()=>setSelectedMovie(null)}/>
)}
</div>
  );
}



export default App;