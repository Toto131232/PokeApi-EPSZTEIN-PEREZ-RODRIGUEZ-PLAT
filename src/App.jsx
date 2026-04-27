import { useState } from "react";
import SearchBar from "./components/SearchBar";
import PokemonCard from "./components/PokemonCard";
import Loader from "./components/Loader";
import "./index.css";


function App() {
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchPokemon = async (name) => {
    if (!name) return;

    setLoading(true);
    setError("");
    setPokemon(null);

    try {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`
      );

      if (!response.ok) {
        throw new Error("Pokémon no encontrado");
      }

      const data = await response.json();

      setPokemon({
        name: data.name,
        image: data.sprites.front_default,
        types: data.types.map((t) => t.type.name),
        weight: data.weight,
        height: data.height,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <h1>Mini Pokédex</h1>
      

      <SearchBar onSearch={fetchPokemon} />

      {loading && <Loader />}
      {error && <p className="error">{error}</p>}
      {pokemon && <PokemonCard pokemon={pokemon} />}
    </div>
  );
}

export default App;