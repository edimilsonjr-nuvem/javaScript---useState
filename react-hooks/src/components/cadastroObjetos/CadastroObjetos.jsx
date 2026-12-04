import { useState } from 'react'
import './CadastroObjetos.css'

function CadastroObjetos() {
    const [nome, setNome] = useState('')
    const [quantidade, setQuantidade] = useState('')
    const [itens, setItens] = useState([])
    const [idEdicao, setIdEdicao] = useState(null)

    function cadastrar() {
        const novoItem = {
            id: crypto.randomUUID(),
            nome: nome.trim(),
            quantidade: Number(quantidade)
        }

        setItens(anteriores => [...anteriores, novoItem])
    }

    function habilitarEdicao(item) {
        setNome(item.nome)
        setQuantidade(String(item.quantidade))
        setIdEdicao(item.id)
    }

    function editar() {
        setItens(anteriores =>
            anteriores.map(item =>
                item.id === idEdicao
                    ? {
                        ...item,
                        nome: nome.trim(),
                        quantidade: Number(quantidade)
                    }
                    : item
            )
        )
    }

    function remover(id) {
        setItens(anteriores =>
            anteriores.filter(item => item.id !== id)
        )

        if (id === idEdicao) {
            limpar()
        }
    }

    function limpar() {
        setNome('')
        setQuantidade('')
        setIdEdicao(null)
    }

    function salvar() {
        if (nome.trim() === "" || quantidade === "") {
            return
        }

        if (!Number.isInteger(Number(quantidade))
            || Number(quantidade) < 0) {
            return
        }


        if (idEdicao === null) {
            cadastrar()
        } else {
            editar()
        }

        limpar()
    }

    return (
        <section>
            <h1>Controle de estoque</h1>

            <input
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder=" o nome do item"
            />
            <input
                type="number"
                value={quantidade}
                onChange={(e) => setQuantidade(e.target.value)}
                placeholder=" Quantidade em estoque"
            />

            <button onClick={salvar}>Salvar</button>

            {idEdicao !== null && (
                <button onClick={limpar}>Cancelar edição</button>
            )}

            <ul>
                {itens.map(item => (
                    <li key={item.id}>
                        {item.nome} - Estoque: {item.quantidade}
                        <button onClick={() => remover(item.id)}>Remover</button>
                        <button onClick={() => habilitarEdicao(item)}>Alterar</button>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default CadastroObjetos