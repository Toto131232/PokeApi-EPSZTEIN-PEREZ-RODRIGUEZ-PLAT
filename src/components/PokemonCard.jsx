function PokemonCard({ pokemon }) {
  return (
    <div className="card">
      <img src={pokemon.image} alt={pokemon.name} />

      <h2>{pokemon.name}</h2>

      <div className="types">
        {pokemon.types.map((type) => (
          <span key={type} className="type-badge">
            {type}
          </span>
        ))}
      </div>

      <div className="info-grid">
        <div className="info-box">
          <div className="label">Peso</div>
          <div className="value">{pokemon.weight}</div>
        </div>

        <div className="info-box">
          <div className="label">Altura</div>
          <div className="value">{pokemon.height}</div>
        </div>
      </div>
    </div>
  );
}

export default PokemonCard;