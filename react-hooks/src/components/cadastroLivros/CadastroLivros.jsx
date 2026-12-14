
import { useEffect, useState } from "react";
import "./CadastroLivros.css"

export default function CadastroLivros() {
    const [titulo, setTitulo] = useState("");
    const [autor, setAutor] = useState("");
    const [anoPublicacao, setAnoPublicacao] = useState("");
    const [livros, setLivros] = useState([]);
    const [idEdicao, setIdEdicao] = useState(null);

    const url = "http://localhost:9090/livros";

    async function listar() {
        const resposta = await fetch(url);
        const dados = await resposta.json();
        setLivros(dados);
    }

    useEffect(() => {
        listar();
    }, []);

    async function cadastrar() {
        const novoLivro = {
            titulo: titulo.trim(),
            autor: autor.trim(),
            anoPublicacao: Number(anoPublicacao)
        };

        const resposta = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(novoLivro)
        });

        const livroSalvo = await resposta.json();
        setLivros((anteriores) => [...anteriores, livroSalvo]);
    }

    function habilitarEdicao(livro) {
        setTitulo(livro.titulo);
        setAutor(livro.autor);
        setAnoPublicacao(String(livro.anoPublicacao));
        setIdEdicao(livro.id);
    }

    async function editar() {
        const livroAtualizado = {
            titulo: titulo.trim(),
            autor: autor.trim(),
            anoPublicacao: Number(anoPublicacao)
        };

        const resposta = await fetch(`${url}/${idEdicao}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(livroAtualizado)
        });

        const livroSalvo = await resposta.json();

        setLivros((anteriores) =>
            anteriores.map((livro) =>
                livro.id === idEdicao ? livroSalvo : livro
            )
        );
    }

    async function remover(id) {
        await fetch(`${url}/${id}`, {
            method: "DELETE"
        });

        setLivros((anteriores) =>
            anteriores.filter((livro) => livro.id !== id)
        );

        if (id === idEdicao) {
            limpar();
        }
    }

    function limpar() {
        setTitulo("");
        setAutor("");
        setAnoPublicacao("");
        setIdEdicao(null);
    }

    async function salvar() {
        if (
            titulo.trim() === "" ||
            autor.trim() === "" ||
            anoPublicacao === ""
        ) {
            return;
        }

        if (
            !Number.isInteger(Number(anoPublicacao)) ||
            Number(anoPublicacao) <= 0
        ) {
            return;
        }

        if (idEdicao === null) {
            await cadastrar();
        } else {
            await editar();
        }

        limpar();
    }

    return (
        <main className="biblioteca">

            <header className="cabecalho">
                <h1>Minha Biblioteca</h1>
                <p>Organize e gerencie seus livros favoritos.</p>
            </header>

            <section className="area-cadastro">
                <h2>
                    {idEdicao === null
                        ? "Cadastrar novo livro"
                        : "Editar livro"}
                </h2>

                <input
                    value={titulo}
                    onChange={(e) => setTitulo(e.target.value)}
                    placeholder="Título do livro"
                />

                <input
                    value={autor}
                    onChange={(e) => setAutor(e.target.value)}
                    placeholder="Autor"
                />

                <input
                    type="number"
                    value={anoPublicacao}
                    onChange={(e) => setAnoPublicacao(e.target.value)}
                    placeholder="Ano de publicação"
                />

                <button onClick={salvar}>
                    {idEdicao === null ? "Cadastrar livro" : "Salvar alterações"}
                </button>

                {idEdicao !== null && (
                    <button onClick={limpar}>
                        Cancelar edição
                    </button>
                )}
            </section>

            <section className="area-biblioteca">
                <div className="titulo-biblioteca">
                    <h2>Livros cadastrados</h2>
                    <span>{livros.length} livro(s)</span>
                </div>

                {livros.length === 0 ? (
                    <div className="biblioteca-vazia">
                        <h3>Sua biblioteca está vazia</h3>
                        <p>Cadastre seu primeiro livro para começar!</p>
                    </div>
                ) : (
                    <div className="lista-livros">
                        {livros.map((livro) => (
                            <article className="card-livro" key={livro.id}>
                                <div className="icone-livro">
                                    📖
                                </div>

                                <div className="informacoes-livro">
                                    <h3>{livro.titulo}</h3>
                                    <p>Autor: {livro.autor}</p>
                                    <span>
                                        Publicado em {livro.anoPublicacao}
                                    </span>
                                </div>

                                <div className="acoes-livro">
                                    <button
                                        onClick={() => habilitarEdicao(livro)}
                                    >
                                        Editar
                                    </button>

                                    <button
                                        onClick={() => remover(livro.id)}
                                    >
                                        Remover
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </section>

        </main>
    );
}
