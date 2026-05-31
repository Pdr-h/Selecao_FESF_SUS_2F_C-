"use client";

import { useEffect, useState } from "react";

interface Produto {
  id: number;
  nome: string;
  descricao: string;
}

export default function Home() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  
  const [novoNome, setNovoNome] = useState("");
  const [novaDescricao, setNovaDescricao] = useState("");

  const buscarProdutos = async () => {
    try {
      const resposta = await fetch("http://localhost:8000/api/produtos");
      if (!resposta.ok) throw new Error("Falha ao buscar os dados");
      const dados = await resposta.json();
      setProdutos(dados);
    } catch (error) {
      setErro("Conexão recusada. O servidor FastAPI está online?");
      console.error(error);
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    buscarProdutos();
  }, []);

  const adicionarProduto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!novoNome || !novaDescricao) return;

    try {
      const resposta = await fetch("http://localhost:8000/api/produtos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome: novoNome, descricao: novaDescricao }),
      });

      if (resposta.ok) {
        setNovoNome("");
        setNovaDescricao("");
        buscarProdutos();
      }
    } catch (error) {
      console.error("Erro ao adicionar produto", error);
    }
  };

  const removerProduto = async (id: number) => {
    try {
      const resposta = await fetch(`http://localhost:8000/api/produtos/${id}`, {
        method: "DELETE",
      });

      if (resposta.ok) {
        buscarProdutos();
      }
    } catch (error) {
      console.error("Erro ao remover produto", error);
    }
  };

  return (
    <main className="min-h-screen bg-[#0d1117] text-slate-300 p-8 font-sans selection:bg-purple-500/30">
      <div className="max-w-3xl mx-auto mt-10">
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500 mb-3 drop-shadow-sm">
            Sistema De Estoque
          </h1>
          <div className="h-1 w-24 bg-gradient-to-r from-purple-500 to-blue-600 mx-auto rounded-full opacity-80"></div>
        </header>

        <form onSubmit={adicionarProduto} className="mb-10 bg-[#161b22] p-6 rounded-xl border border-slate-800 shadow-md">
          <h3 className="text-lg font-bold text-slate-100 mb-4">Novo Registro</h3>
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Nome do item"
              value={novoNome}
              onChange={(e) => setNovoNome(e.target.value)}
              className="flex-1 bg-[#0d1117] border border-slate-700 text-slate-200 px-4 py-2 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              required
            />
            <input
              type="text"
              placeholder="Descrição"
              value={novaDescricao}
              onChange={(e) => setNovaDescricao(e.target.value)}
              className="flex-[2] bg-[#0d1117] border border-slate-700 text-slate-200 px-4 py-2 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              required
            />
            <button
              type="submit"
              className="bg-purple-600 hover:bg-purple-500 text-white font-bold px-6 py-2 rounded-lg transition-colors"
            >
              Adicionar
            </button>
          </div>
        </form>

        {carregando && (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-purple-500"></div>
          </div>
        )}
        
        {erro && (
          <div className="bg-red-950/40 border border-red-500/50 text-red-400 px-6 py-4 rounded-lg backdrop-blur-sm shadow-lg mb-6">
            <span className="font-mono text-sm">⚠️ {erro}</span>
          </div>
        )}

        {!carregando && !erro && (
          <div className="grid gap-6">
            {produtos.map((produto) => (
              <div 
                key={produto.id} 
                className="group relative bg-[#161b22] p-6 rounded-xl border border-slate-800 hover:border-purple-500/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(168,85,247,0.15)] overflow-hidden flex justify-between items-center"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-slate-800 group-hover:bg-purple-500 transition-colors duration-300"></div>
                <div className="pl-4">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-xl font-bold text-slate-100 group-hover:text-purple-300 transition-colors">
                      {produto.nome}
                    </h2>
                    <span className="text-xs font-mono text-slate-500 bg-slate-900 px-2 py-1 rounded border border-slate-800">
                      ID:{produto.id.toString().padStart(3, '0')}
                    </span>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {produto.descricao}
                  </p>
                </div>
                
                <button
                  onClick={() => removerProduto(produto.id)}
                  className="ml-4 text-slate-600 hover:text-red-400 hover:bg-red-400/10 p-3 rounded-lg transition-all duration-200"
                  title="Remover"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))}

            {produtos.length === 0 && (
              <div className="text-center text-slate-500 py-10 bg-[#161b22] rounded-xl border border-slate-800 border-dashed">
                Nenhum registro encontrado.
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}