# Seleção FESF-SUS: API + Front-end com Docker

Este repositório foi desenvolvido para atender ao **Item 02 do barema**, demonstrando a conteinerização funcional de uma aplicação completa utilizando **Docker** e **Docker Compose**.

A solução é composta por:

* **Back-end:** API desenvolvida em Python utilizando FastAPI.
* **Front-end:** Interface web desenvolvida em React com Next.js.
* **Docker Compose:** Responsável pela orquestração e integração dos serviços.

A aplicação permite operações básicas de **listagem, inserção e exclusão de dados**, disponibilizando também documentação automática da API através do Swagger.

---

# Estrutura do Projeto

```text
/
├── backend/
│   ├── Dockerfile
│   ├── requirements.txt
│   └── código da API FastAPI
│
├── frontend/
│   ├── Dockerfile
│   ├── package.json
│   └── aplicação Next.js
│
└── docker-compose.yml
```

### Diretórios

#### `/backend`

Contém toda a aplicação Back-end desenvolvida com FastAPI, incluindo:

* Código-fonte da API
* Arquivo de dependências (`requirements.txt`)
* Dockerfile para construção da imagem Python

#### `/frontend`

Contém a interface do usuário desenvolvida em Next.js, incluindo:

* Código-fonte da aplicação web
* Arquivos de configuração do Node.js
* Dockerfile para construção da imagem do Front-end

#### `docker-compose.yml`

Arquivo localizado na raiz do projeto responsável por:

* Construir as imagens dos serviços
* Criar os contêineres
* Configurar a comunicação entre Front-end e Back-end
* Gerenciar a inicialização da aplicação completa

---

# Pré-requisitos

Não é necessário instalar Python, Node.js ou qualquer dependência localmente.

É necessário apenas:

* Docker
* Docker Compose

---

# Como Executar

## 1. Clonar o Repositório

```bash
git clone <url-do-repositorio>
```

## 2. Acessar a Pasta do Projeto

```bash
cd nome-do-projeto
```

## 3. Executar os Contêineres

Na raiz do projeto, execute:

```bash
docker-compose up --build
```

O Docker irá:

1. Construir as imagens do Front-end e Back-end.
2. Instalar todas as dependências necessárias.
3. Criar os contêineres.
4. Inicializar os serviços de forma integrada.

Aguarde a conclusão do processo de build e inicialização.

---

# Acesso aos Serviços

Após a execução dos contêineres, os serviços estarão disponíveis nos seguintes endereços:

### Front-end

```text
http://localhost:3000
```

### API

```text
http://localhost:8000/api/produtos
```

### Documentação Swagger

```text
http://localhost:8000/docs
```

---

# Encerrando a Aplicação

Para interromper os serviços:

```bash
Ctrl + C
```

Ou, em outro terminal:

```bash
docker-compose down
```

Este comando encerra e remove os contêineres criados pelo Docker Compose.

---

# Tecnologias Utilizadas

* Python
* FastAPI
* React
* Next.js
* Docker
* Docker Compose

---

# Objetivo

O objetivo deste projeto é demonstrar a utilização de conteinerização para execução integrada de aplicações Front-end e Back-end, garantindo portabilidade, padronização do ambiente de execução e facilidade de implantação utilizando Docker.
