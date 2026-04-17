import "./App.css";
import { PokemonCard } from "./PokemonCard.jsx";
import { data } from "../public/data/pokemon_data.js";

const Gallery = (props) => {
  return (
    <div className="gallery">
      {props.pokemon.map((poke) => <PokemonCard key={poke.id} data={poke} />)}
    </div>
  );
};

const App = () => {
  return <Gallery pokemon={data} />;
};

export default App;
