from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Produto(BaseModel):
    id: int
    nome: str
    descricao: str

class ProdutoCreate(BaseModel):
    nome: str
    descricao: str

banco_de_dados = [
    {"id": 1, "nome": "Teclado Mecânico", "descricao": "Teclado switch brown para digitação."},
    {"id": 2, "nome": "Monitor 24 polegadas", "descricao": "Monitor IPS Full HD."},
    {"id": 3, "nome": "Mouse Sem Fio", "descricao": "Mouse ergonômico com bateria de longa duração."}
]

@app.get("/api/produtos", response_model=List[Produto])
def obter_produtos():
    return banco_de_dados

@app.post("/api/produtos", response_model=Produto)
def adicionar_produto(produto: ProdutoCreate):
    novo_id = max([p["id"] for p in banco_de_dados], default=0) + 1
    novo_produto = {"id": novo_id, "nome": produto.nome, "descricao": produto.descricao}
    banco_de_dados.append(novo_produto)
    return novo_produto

@app.delete("/api/produtos/{produto_id}")
def remover_produto(produto_id: int):
    for i, p in enumerate(banco_de_dados):
        if p["id"] == produto_id:
            del banco_de_dados[i]
            return {"mensagem": "Produto removido com sucesso"}
    raise HTTPException(status_code=404, detail="Produto não encontrado")