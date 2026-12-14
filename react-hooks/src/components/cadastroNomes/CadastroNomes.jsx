import { useState } from 'react'
import './CadastroNomes.css'

export default function CadastroNomes() {

    const [nomes, setNomes] = useState([])
    const [novoNome, setNovoNome] = useState("")

    function adicionarNome() {
        if (novoNome.trim() === "") return

        setNomes([...nomes, novoNome])
        setNovoNome("")
    }

    return (
        <>
            <h2>Lista de Nomes</h2>

            <input
                type="text"
                value={novoNome}
                onChange={(e) => setNovoNome(e.target.value)}
                placeholder="Digite um nome"
            />

            <button onClick={adicionarNome}>
                Adicionar
            </button>

            <ul>
                {nomes.map((nome, index) => (
                    <li key={index}>{nome}</li>
                ))}
            </ul>
        </>
    )
}
