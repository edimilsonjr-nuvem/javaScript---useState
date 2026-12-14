import { useEffect, useState } from "react";
import './PokemonList.css';

export default function PokemonList() {
    const [pokemons, setPokemons] = useState([]);
    const [pokemonSelecionado, setPokemonSelecionado] = useState(null);

    useEffect(() => {
        async function loadPokemons() {
            const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");
            const data = await response.json();
            setPokemons(data.results);
        }

        loadPokemons();
    }, []);

    async function buscarPokemon(url) {
        const response = await fetch(url);
        const data = await response.json();
        setPokemonSelecionado(data);
    }

    return (
        <div>
            <div className="pokemo-container">
                {pokemons.map((pokemon, index) => (
                    <div
                        key={index}
                        className="pokemon-card"
                        onClick={() => buscarPokemon(pokemon.url)}
                    >
                        <h3>{pokemon.name}</h3>

                        <img
                            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png`}
                            alt={pokemon.name}
                        />
                    </div>
                ))}
            </div>

            {pokemonSelecionado && (
                <div className="pokemon-details">
                    <button
                        className="close-button"
                        onClick={() => setPokemonSelecionado(null)}
                    >
                        ✕
                    </button>

                    <h2>{pokemonSelecionado.name}</h2>

                    <img
                        src={pokemonSelecionado.sprites.other["official-artwork"].front_default}
                        alt={pokemonSelecionado.name}
                    />

                    <p>Número: #{pokemonSelecionado.id}</p>

                    <p>
                        Tipo: {pokemonSelecionado.types.map(t => t.type.name).join(", ")}
                    </p>

                    <p>Altura: {pokemonSelecionado.height / 10} m</p>

                    <p>Peso: {pokemonSelecionado.weight / 10} kg</p>

                    <h3>Habilidades</h3>

                    <p>
                        {pokemonSelecionado.abilities.map(a => a.ability.name).join(", ")}
                    </p>

                    <h3>Status</h3>

                    {pokemonSelecionado.stats.map(stat => (
                        <p key={stat.stat.name}>
                            {stat.stat.name}: {stat.base_stat}
                        </p>
                    ))}
                </div>
            )}
        </div>
    );
}