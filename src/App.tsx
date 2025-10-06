import { useState } from "react";
import Search from "./components/Search";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OTIONS = {
  methos: "GET",
  headers: {
    accept: "application/json",
    Authoization: `Beaeer ${API_KEY}`,
  },
};

const App = () => {
  const fetchMovies = async () => {
    try {
      const endpoint = `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;
      const response = await fetch(endpoint, API_OTIONS )
    } catch (error) {
      console.error(`Error fetching movies: ${error}`);
    }
  };

  const [errorMesage, seterrorMesage] = useState ("");
  const [movieSearch, setMovieSearch] = useState("");
  return (
    <main>
      <div className="pattern" />
      <div className="wrapper">
        <header>
          <img src="./hero.png" alt="Hero Banner" />
          <h1>
            {" "}
            Find{" "}
            <span className="text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 to-pink-500">
              Movies
            </span>{" "}
            you like without hastle
          </h1>
        </header>
        <Search movLSearch={movieSearch} />
      </div>
    </main>
  );
};

export default App;
