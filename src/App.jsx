import "./App.css";

const App = () => {
  return (
      <div class="poke-card">
      <div class="image-container">
        <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/1.svg" className="image"/>
      </div>
      <div class="details">
        <div class="meta">
          <h2 class="title">Bulbasar</h2>
          <div class="type">
            <span class="grass">Grass</span>
            <span class="grass">Grass</span>
          </div>
          </div>
          <div class="attribute">
            <span class="stat">height</span>
            <span class="value">69</span>
          </div>
      </div>
    </div>
  );
};

export default App;
