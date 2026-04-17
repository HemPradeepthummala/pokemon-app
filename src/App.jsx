import "./App.css";

const ImageContainer = (props) => {
  return (
    <div className="image-container">
      <img
        src={props.img}
        className="image"
      />
    </div>
  );
};

const Type = (props) => <span className={props.type}>{props.type}</span>;

const Types = (props) => {
  return (
    <div className="type">
      {props.types.map((type) => <Type key={type} type={type} />)}
    </div>
  );
};

const Title = (props) => {
  return <h2 className="title">{props.name}</h2>;
};

const PokemonBasic = (props) => {
  return (
    <div className="meta">
      <Title name={props.name} />
      <Types types={props.types} />
    </div>
  );
};

const Stat = (props) => <span className="stat">{props.stat}</span>;
const Value = (props) => <span className="value">{props.value}</span>;

const Attributes = (props) => {
  const attributes = Object.entries(props.attributes);
  console.log(attributes);
  return attributes.map(([stat, value], idx) => (
    <div key={idx} className="attribute">
      <Stat stat={stat} />
      <Value value={value} />
    </div>
  ));
};

const Details = (props) => {
  return (
    <div className="details">
      <PokemonBasic name={props.data.name} types={props.data.types} />
      <Attributes attributes={props.data.attributes} />
    </div>
  );
};

const App = () => {
  const data = {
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
  };

  return (
    <div className="poke-card">
      <ImageContainer img={data.img} />
      <Details data={data} />
    </div>
  );
};

export default App;
