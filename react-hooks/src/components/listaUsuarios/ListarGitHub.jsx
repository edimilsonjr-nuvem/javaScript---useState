import { useState, useEffect } from 'react'
import './ListarGitHub.css'

function ListarGitHub() {
  const [usuario, setUsuario] = useState(null)
  const [repositorios, setRepositorios] = useState([])

  useEffect(() => {
    fetch('https://api.github.com/users/edimilsonjr-nuvem')
      .then(resposta => resposta.json())
      .then(dados => {
        setUsuario(dados)
      })

    fetch('https://api.github.com/users/edimilsonjr-nuvem/repos')
      .then(resposta => resposta.json())
      .then(dados => {
        setRepositorios(dados)
      })
  }, [])

  return (
    <>
      <h1>Meu GitHub</h1>

      {usuario && (
        <div>
          <img src={usuario.avatar_url} alt="Minha foto" width="150" />
          <h2>{usuario.name}</h2>
        </div>
      )}

      <h2>Meus Repositórios</h2>

      {repositorios.map(repo => (
        <div key={repo.id}>
          <h3>{repo.name}</h3>
          <p>{repo.description}</p>
          <a href={repo.html_url} target="_blank" rel="noreferrer">
            Acessar repositório
          </a>
        </div>
      ))}
    </>
  )
}

export default ListarGitHub
