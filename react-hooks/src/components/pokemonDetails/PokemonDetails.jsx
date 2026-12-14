
import { useEffect, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import "./PokemonDetails.css";

export default function PokemonDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();

    const [pokemon, setPokemon] = useState(null);
    const [species, setSpecies] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        async function loadPokemon() {
            try {
                setLoading(true);
                setError(false);

                const [pokemonResponse, speciesResponse] =
                    await Promise.all([
                        fetch(`https://pokeapi.co/api/v2/pokemon/${id}`),
                        fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`)
                    ]);

                // Verificação das requisições
                console.log("ID recebido:", id);
                console.log("Resposta Pokémon:", pokemonResponse.status);
                console.log("Resposta espécie:", speciesResponse.status);

                if (!pokemonResponse.ok || !speciesResponse.ok) {
                    throw new Error("Pokémon não encontrado");
                }

                const pokemonData = await pokemonResponse.json();
                const speciesData = await speciesResponse.json();

                setPokemon(pokemonData);
                setSpecies(speciesData);

            } catch (error) {
                console.error("Erro ao buscar Pokémon:", error);
                setError(true);
            } finally {
                setLoading(false);
            }
        }

        loadPokemon();
    }, [id]);

    if (loading) {
        return <h2 className="loading">Carregando Pokémon...</h2>;
    }

    if (error || !pokemon || !species) {
        return (
            <div className="error-page">
                <h2>Pokémon não encontrado!</h2>

                <button onClick={() => navigate("/")}>
                    Voltar para Pokédex
                </button>
            </div>
        );
    }

    const animatedSprite =
        pokemon.sprites.versions?.["generation-v"]?.["black-white"]?.animated?.front_default;

    const artwork =
        pokemon.sprites.other["official-artwork"].front_default;

    const description =
        species.flavor_text_entries.find(
            entry => entry.language.name === "pt"
        )?.flavor_text ||
        species.flavor_text_entries.find(
            entry => entry.language.name === "en"
        )?.flavor_text ||
        "Descrição indisponível.";

    const statNames = {
        hp: "HP",
        attack: "Ataque",
        defense: "Defesa",
        "special-attack": "Ataque Especial",
        "special-defense": "Defesa Especial",
        speed: "Velocidade"
    };

    return (
        <div className="details-container">

            {/* Botão voltar */}
            <button
                className="back-button"
                onClick={() => navigate("/", {
                    state: {
                        scrollY: location.state?.scrollY ?? 0
                    }
                })}
            >
                ← Voltar para Pokédex
            </button>

            {/* Cabeçalho */}
            <div className="pokemon-header">
                <span className="pokemon-number">
                    Nº {String(pokemon.id).padStart(3, "0")}
                </span>

                <h1>{pokemon.name}</h1>

                <div className="pokemon-types">
                    {pokemon.types.map(type => (
                        <span
                            key={type.type.name}
                            className={`type ${type.type.name}`}
                        >
                            {type.type.name}
                        </span>
                    ))}
                </div>

                {/* Imagem animada */}
                <img
                    className="pokemon-animated"
                    src={animatedSprite || artwork}
                    onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = artwork;
                    }}
                    alt={pokemon.name}
                />
            </div>

            {/* Descrição */}
            <section className="details-section">
                <h2>Sobre o Pokémon</h2>
                <p>{description.replace(/\f|\n/g, " ")}</p>
            </section>

            {/* Características */}
            <section className="details-section">
                <h2>Características</h2>

                <div className="info-grid">
                    <div className="info-box">
                        <span>Altura</span>
                        <strong>{pokemon.height / 10} m</strong>
                    </div>

                    <div className="info-box">
                        <span>Peso</span>
                        <strong>{pokemon.weight / 10} kg</strong>
                    </div>

                    <div className="info-box">
                        <span>Experiência base</span>
                        <strong>{pokemon.base_experience ?? "N/A"}</strong>
                    </div>

                    <div className="info-box">
                        <span>Taxa de captura</span>
                        <strong>{species.capture_rate}</strong>
                    </div>

                    <div className="info-box">
                        <span>Habitat</span>
                        <strong>
                            {species.habitat?.name || "Desconhecido"}
                        </strong>
                    </div>

                    <div className="info-box">
                        <span>Felicidade base</span>
                        <strong>{species.base_happiness}</strong>
                    </div>
                </div>
            </section>

            {/* Habilidades */}
            <section className="details-section">
                <h2>Habilidades</h2>

                <div className="ability-list">
                    {pokemon.abilities.map(item => (
                        <div
                            className="ability-box"
                            key={item.ability.name}
                        >
                            <strong>
                                {item.ability.name.replace("-", " ")}
                            </strong>

                            <span>
                                {item.is_hidden
                                    ? "Habilidade oculta"
                                    : "Habilidade normal"}
                            </span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Atributos */}
            <section className="details-section">
                <h2>Atributos de batalha</h2>

                {pokemon.stats.map(stat => (
                    <div className="stat-row" key={stat.stat.name}>
                        <span>{statNames[stat.stat.name]}</span>

                        <strong>{stat.base_stat}</strong>

                        <div className="stat-bar">
                            <div
                                className="stat-fill"
                                style={{
                                    width: `${(stat.base_stat / 255) * 100}%`
                                }}
                            />
                        </div>
                    </div>
                ))}
            </section>

            {/* Movimentos */}
            <section className="details-section">
                <h2>
                    Movimentos disponíveis ({pokemon.moves.length})
                </h2>

                <div className="moves-list">
                    {pokemon.moves.map(item => (
                        <span className="move" key={item.move.name}>
                            {item.move.name.replaceAll("-", " ")}
                        </span>
                    ))}
                </div>
            </section>

        </div>
    );
}
