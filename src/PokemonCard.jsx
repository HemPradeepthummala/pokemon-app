
const ImageContainer = (props) => {
  return (
    <div className="img-container">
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

const Stat = (props) => <p className="stat">{props.stat}</p>;
const Value = (props) => <p className="value">{props.value}</p>;

const Attributes = (props) => {
  const attributes = Object.entries(props.attributes);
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

export const PokemonCard = (props) => {
  return <div className="poke-card">
      <ImageContainer img={props.data.img} />
      <Details data={props.data} />
    </div>
}