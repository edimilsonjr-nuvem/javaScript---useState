import { useState, useEffect } from 'react'
import './UsuarioGitHub.css'

export default function UsuarioGitHub() {

    const [usuario, setUsuario] = useState(null)
    const [repositorios, setRepositorios] = useState([])

    useEffect(() => {
        async function buscarUsuario() {

            const resposta = await fetch("https://api.github.com/users/EvaldoGios")
            const dados = await resposta.json()

            setUsuario(dados)

            const respostaRepos = await fetch("https://api.github.com/users/EvaldoGios/repos")
            const dadosRepos = await respostaRepos.json()

            setRepositorios(dadosRepos)
        }

        buscarUsuario()
    }, [])


    return (
        <div className="github-container">

            {usuario && (
                <div className="perfil">
                    <img
                        className="foto-perfil"
                        src={usuario.avatar_url}
                        alt="Foto do usuário"
                    />

                    <h2>{usuario.name}</h2>
                </div>
            )}

            <div className="repositorios">

                <h2>Meus repositórios</h2>

                <div className="lista-repositorios">

                    {repositorios.map((repositorio) => (
                        <div className="card-repositorio" key={repositorio.id}>

                            <h3>{repositorio.name}</h3>

                            <p>
                                {repositorio.description || "Sem descrição disponível."}
                            </p>

                            <a
                                href={repositorio.html_url}
                                target="_blank"
                                rel="noreferrer"
                            >
                                Acessar repositório
                            </a>

                        </div>
                    ))}

                </div>

            </div>

        </div>
    )

}
