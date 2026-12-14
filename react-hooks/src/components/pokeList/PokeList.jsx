
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./PokeList.css";

export default function PokeList() {
    const [pokemons, setPokemons] = useState([]);
    const navigate = useNavigate();
    const location = useLocation();

    // Busca os 151 primeiros Pokémons
    useEffect(() => {
        async function loadPokemons() {
            const response = await fetch(
                "https://pokeapi.co/api/v2/pokemon?limit=151"
            );

            const data = await response.json();
            setPokemons(data.results);
        }

        loadPokemons();
    }, []);

    // Restaura a posição anterior da página
    useEffect(() => {
        if (location.state?.scrollY != null && pokemons.length > 0) {
            requestAnimationFrame(() => {
                window.scrollTo({
                    top: location.state.scrollY,
                    behavior: "instant"
                });
            });
        }
    }, [pokemons.length, location.state]);

    return (
        <div className="pokemon-container">
            {pokemons.map((pokemon, index) => (
                <div
                    key={index}
                    className="pokemon-card"
                    onClick={() => navigate(`/pokemon/${index + 1}`, {
                        state: { scrollY: window.scrollY }
                    })}
                >
                    <h3>{pokemon.name}</h3>

                    <img
                        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png`}
                        alt={pokemon.name}
                    />
                </div>
            ))}
        </div>
    );
}
