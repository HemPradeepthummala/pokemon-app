import "./App.css";
import { PokemonCard } from "./PokemonCard.jsx";

const Gallery = (props) => {
  return props.pokemon.map((poke) => <PokemonCard key={poke.id} data={poke} />);
};

const App = () => {
  const data = [{
    "id": 1,
    "name": "Bulbasaur",
    "types": ["grass", "poison"],
    "attributes": {
      "weight": 69,
      "baseXp": 64,
      "hp": 45,
      "attack": 49,
      "defense": 49,
      "speed": 45,
    },
    "img":
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/1.svg",
  }, {
    "id": 2,
    "name": "Bulbasaur",
    "types": ["grass", "poison"],
    "attributes": {
      "weight": 69,
      "baseXp": 64,
      "hp": 45,
      "attack": 49,
      "defense": 49,
      "speed": 45,
    },
    "img":
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/1.svg",
  }];

  return <Gallery pokemon={data} />;
};

export default App;
