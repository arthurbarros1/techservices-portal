# 💻 TechServices Portal

> Aplicação **Full-Stack** corporativa (Java Spring Boot + React + PostgreSQL) para a gestão e contratação de serviços de Tecnologia da Informação — evolução da versão estática original em HTML5, CSS3 e JavaScript Vanilla (AV1).

[![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://arthurbarros1.github.io/techservices-portal/av1/)
[![HTML5](https://img.shields.io/badge/HTML5-Semântico-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#)
[![CSS3](https://img.shields.io/badge/CSS3-Moderno-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#)
[![Java](https://img.shields.io/badge/Java-17%2B-007396?style=for-the-badge&logo=java&logoColor=white)](#)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white)](#)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)](#)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](#)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-JPA-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](#)
[![Licença](https://img.shields.io/badge/Licença-MIT-green?style=for-the-badge)](#)

---

## 📌 Visão Geral do Projeto

O **TechServices Portal** é uma aplicação **Full-Stack** corporativa composta por uma API REST em **Java Spring Boot** (Spring Data JPA), persistência em **PostgreSQL** e uma interface SPA em **React** (Vite + Hooks). O sistema simula o ecossistema digital de uma empresa de serviços de TI, abrangendo desde a presença institucional e comunicação com clientes até fluxos completos de autenticação, cadastro de clientes e de serviços, validações avançadas de dados cadastrais e um carrinho de solicitações persistido no banco de dados.

O projeto nasceu na avaliação acadêmica **AV1** como um site estático construído com tecnologias web nativas (HTML5, CSS3 e JavaScript Vanilla), demonstrando os fundamentos da web: **estruturação semântica, cascata e especificidade de estilos, manipulação de DOM e validações algorítmicas**. Essa versão original foi preservada integralmente como marco histórico na pasta [`/av1`](av1/). Na **AV2**, o portal evoluiu para a arquitetura Full-Stack atual, organizada nas pastas [`/backend`](backend/) e [`/frontend`](frontend/), mantendo o layout e a identidade visual da AV1.

---

## 🚀 Demonstração Online

Acesse a **versão estática original (AV1)** diretamente pelo navegador:

👉 **[https://arthurbarros1.github.io/techservices-portal/av1/](https://arthurbarros1.github.io/techservices-portal/av1/)**

> ⚠️ **Atenção:** o GitHub Pages hospeda apenas arquivos estáticos, por isso o link acima exibe somente a versão da AV1 (HTML, CSS e JavaScript puro). A aplicação Full-Stack da AV2 (Spring Boot + React + PostgreSQL) depende de um servidor Java e de um banco de dados e deve ser executada localmente, com o PostgreSQL em container via Docker Compose. Consulte a seção [Como Rodar o Projeto Localmente](#-como-rodar-o-projeto-localmente).

---

## 🖥️ Arquitetura das Páginas e Funcionalidades

O portal é composto por **5 páginas interligadas**, mantendo coerência visual, tipográfica e de paleta de cores em toda a experiência:

### 1. Página Institucional (`index.html`)
* **Header:** Identidade visual, logotipo da empresa, slogan e menu de navegação direcionando para Login, Cadastro e Painel de Serviços (com link condicional).
* **Apresentação e Mídia:** Seção de história da empresa e vídeo institucional incorporado via *streaming* do YouTube.
* **Galeria de Fotos:** Grade responsiva com instalações físicas e equipe técnica da empresa.
* **Vitrine de Serviços:** Apresentação estática e visual das soluções de TI oferecidas.
* **Corpo Diretivo:** Tabela estruturada contendo cargos, nomes e mini currículos dos fundadores.
* **Container de Rolagem Automática:** Área técnica demonstrando o uso de `overflow: auto` para conteúdos longos sem quebrar o grid principal.
* **Footer:** Canais de atendimento (telefone fixo, WhatsApp corporativo e link direto `mailto`), endereço físico e mostruário das formas de pagamento aceitas (Pix, cartões de crédito e boleto).

### 2. Autenticação de Clientes (`login.html`)
* Identificação clara da página e logotipo corporativo.
* Formulário com validação de formato de e-mail e campo de senha obrigatório.
* Botão de submissão com validações via JavaScript puro e feedback ao usuário.
* Botão **Limpar** com reset automático e aplicação imediata de foco (`focus()`) no campo de login.
* Rotas de navegação direta para cadastro e recuperação/troca de senha.

### 3. Redefinição de Credenciais (`troca-senha.html`)
* Painel de instruções visuais explícitas detalhando a regra de composição e requisitos de segurança.
* **Regras de Complexidade:**
  * Mínimo de 6 caracteres.
  * Pelo menos 1 caractere numérico (0-9).
  * Pelo menos 1 letra maiúscula (A-Z).
  * Pelo menos 1 caractere especial permitido: `@`, `#`, `$`, `%`, `&`, `!`, `?`, `/`, `+`, `=`, `.`.
  * **Bloqueio explícito** de caracteres não permitidos: `}`, `^`, `;`, `<`, `>`.
* Validação de confirmação de senha, feedback por notificação em tela e redirecionamento de histórico (`window.history.back()`).

### 4. Cadastro de Novos Clientes (`cadastro.html`)
* Coleta completa de dados cadastrais: nome completo, e-mail/login, senhas com confirmação, CPF, data de nascimento, telefone/WhatsApp, estado civil e grau de escolaridade.
* **Validações Rigorosas:**
  * **Nome Próprio:** Mínimo de duas palavras, primeira palavra com pelo menos 2 caracteres e proibição de caracteres especiais.
  * **CPF:** Aplicação de máscara em tempo real (`NNN.NNN.NNN-NN`), restrição exclusiva a dígitos numéricos e validação matemática real dos dois dígitos verificadores (módulo 11).
  * **Maioridade:** Cálculo dinâmico comparando a data de nascimento informada com a data atual (mínimo de 18 anos completos).
  * **Telefone/WhatsApp:** Validação de formato nacional (campo opcional, mas com validação estrita se preenchido).
  * **Valores Padrão:** Radio button pré-selecionado em `Solteiro(a)` e select box em `2º grau completo`.

### 5. Painel de Serviços e Ordens de Serviço (`servicos.html`)
* Painel centralizado em página única com layout modular em seções:
* **Identificação:** Resumo do perfil do cliente conectado (labels fixos de identificação).
* **Novo Pedido (Reatividade em JS puro):**
  * Seleção dinâmica de serviços em combo box.
  * Atualização imediata do preço e prazo de execução correspondente.
  * Cálculo dinâmico da data prevista de atendimento somando o prazo em dias à data corrente.
  * Status inicial padronizado como `EM ELABORAÇÃO`.
* **Tabela de Ordens de Serviço:**
  * Histórico de solicitações com ordenação cronológica crescente.
  * Funcionalidade completa de inclusão em tempo real de novas ordens na tabela.
  * Remoção dinâmica de registros individuais via botão **Excluir** vinculado à respectiva linha da tabela.

---

## 🛠️ Tecnologias e Conceitos Aplicados

| Tecnologia | Finalidade e Conceitos Demonstrados |
| :--- | :--- |
| **HTML5 Semântico** | Uso de `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<figure>`, formulários acessíveis e tabelas estruturadas; ausência de tags obsoletas. |
| **CSS3 Avançado** | Arquitetura modular, variáveis CSS (`:root`), Flexbox e CSS Grid para alinhamento e diagramação, controle de rolagem (`overflow: auto`) e tipografia hierárquica. |
| **Cascata e Especificidade** | Demonstração prática dos níveis de estilo: CSS externo (`assets/css/`), estilos na tag `<style>` e sobrescrita controlada via atributo `style="..."` *inline*. |
| **JavaScript Vanilla** | Manipulação direta do DOM, eventos de formulário, regex de validação, cálculos temporais com `Date()`, algoritmo do dígito verificador de CPF e operações dinâmicas em tabelas. |

---

## 🚀 AV2 — Evolução Full Stack (Spring Boot + React)

Na AV2 o portal passou a ter persistência real: o frontend foi reescrito em **React (Vite)** com Hooks e consome uma **API REST em Spring Boot** com banco **PostgreSQL**. O site estático da AV1 foi preservado em [`av1/`](av1/).

### Endpoints da API

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `POST` | `/api/auth/login` | Recebe `{login, senha}` e retorna `true`/`false`. |
| `PUT` | `/api/auth/password` | Recebe `{login, senhaAtual, novaSenha}`; valida a atual (401 se não conferir) e grava a nova. |
| `POST` | `/api/clientes` | Cadastra cliente (201); **409** se o login já existir. |
| `POST` | `/api/servicos` | Cadastra serviço de TI (id por autoincremento). |
| `GET` | `/api/servicos` | Lista todos os serviços de TI. |
| `GET` | `/api/solicitacoes/{login}` | Lista as solicitações do cliente. |
| `PUT` | `/api/solicitacoes/{login}` | Recebe a lista completa; remove as antigas do cliente e grava a nova (transação única). |
| `GET` | `/api/clientes/{login}` | *Auxiliar:* nome do cliente para o painel (sem senha). |

Erros seguem o formato `{ status, erro, mensagem, campos }`. Senhas são gravadas com **BCrypt** e as regras de composição da AV1 também são validadas no servidor.

### Páginas React

| Rota | Página | API consumida |
| :--- | :--- | :--- |
| `/` | Institucional (Home) | — |
| `/login` | Login | `POST /api/auth/login` |
| `/troca-senha` | Troca de senha | `PUT /api/auth/password` |
| `/cadastro` | Cadastro de cliente | `POST /api/clientes` |
| `/servicos` | Carrinho / solicitações (protegida) | `GET /api/servicos`, `GET` e `PUT /api/solicitacoes/{login}` |
| `/servicos/novo` | Cadastro de serviço de TI (protegida) | `POST` e `GET /api/servicos` |

Todo o estado é controlado por Hooks (`useState`, `useEffect`, `useContext`, `useRef` para foco); não há manipulação direta do DOM.

---

## 📁 Estrutura do Projeto

```bash
techservices-portal/
├── backend/                      # API REST — Java 17+, Spring Boot 3, Spring Data JPA, PostgreSQL
│   ├── src/main/java/br/com/techservices/
│   │   ├── config/               # CORS, BCrypt e carga inicial do catálogo
│   │   ├── controller/           # AuthController, ClienteController, ServicoTIController, SolicitacaoController
│   │   ├── dto/                  # Records de requisição/resposta com Bean Validation
│   │   ├── exception/            # ApiException + handler global de erros
│   │   ├── model/                # Entidades Cliente, ServicoTI, SolicitacaoServicoTI
│   │   ├── repository/           # Repositórios Spring Data
│   │   └── service/              # Regras de negócio
│   ├── src/test/                 # Testes de integração (MockMvc + H2)
│   ├── docker-compose.yml        # PostgreSQL local opcional
│   ├── mvnw / mvnw.cmd           # Maven Wrapper (não exige Maven instalado)
│   └── pom.xml
├── backend-node/                 # API espelho em Node.js + Express (mesmas rotas e banco; porta 3000)
├── frontend/                     # SPA — React 18 + Vite + React Router
│   ├── public/img/               # Imagens da AV1
│   └── src/
│       ├── components/           # layout/, ui/, auth/, cadastro/, home/, servicos/
│       ├── context/              # Sessão do cliente logado
│       ├── hooks/                # Hooks reutilizáveis (foco de campos, redirecionamento)
│       ├── pages/                # Um componente principal por página
│       ├── services/api.js       # Cliente HTTP (fetch)
│       ├── styles/               # CSS da AV1 + complementos (app.css)
│       └── utils/                # Validadores e formatadores
├── av1/                          # Versão estática original (HTML/CSS/JS puro)
├── LICENSE
└── README.md
```

---

## 💻 Como Rodar o Projeto Localmente

**Pré-requisitos:** Java 17+, Node.js 18+ e PostgreSQL (local ou via Docker).

### 1. Banco de dados

Crie o banco `techservices` no seu PostgreSQL, ou suba um container:

```bash
cd backend
docker compose up -d
```

As credenciais padrão são `postgres` / `postgres` em **`localhost:5434`**. O container usa a porta 5434 no host para não colidir com um PostgreSQL instalado nativamente no Windows, que costuma ocupar a 5432. Para apontar para outro banco, defina as variáveis `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` e `DB_PASSWORD` (ou `DB_URL` com a URL JDBC completa). As tabelas são criadas automaticamente pelo JPA e o catálogo da AV1 é inserido na primeira execução.

### 2. Backend (porta 8080)

```bash
cd backend
./mvnw spring-boot:run        # Windows: mvnw.cmd spring-boot:run
./mvnw test                   # testes de integração (usam H2, não precisam do PostgreSQL)
```

### 3. Frontend (porta 5173)

```bash
cd frontend
npm install
npm run dev
```

Acesse <http://localhost:5173>. A URL padrão da API pode ser alterada em `frontend/.env.local` (`VITE_API_URL`, ver `.env.example`). As origens liberadas no CORS ficam em `app.cors.allowed-origins` (variável `CORS_ORIGINS`).

### 4. Backend alternativo em Node.js (porta 3000) — opcional

```bash
cd backend-node
npm install
npm start
```

Ele usa o mesmo banco do Spring Boot. Os detalhes estão em [`backend-node/README.md`](backend-node/README.md).

---

## 🔀 Demonstração: trocando de backend pela barra de endereço

Com o **Spring Boot na porta 8080** e o **Node.js na porta 3000** rodando ao mesmo tempo, sobre o mesmo PostgreSQL, o frontend troca de backend só pelo parâmetro `?api=` na URL. Não é preciso mexer em código nem reiniciar o Vite.

| Abra no navegador | Backend usado |
| :--- | :--- |
| <http://localhost:5173/?api=http://localhost:3000> | Node.js / Express |
| <http://localhost:5173/?api=http://localhost:8080> | Java / Spring Boot |
| <http://localhost:5173/?api=padrao> | Limpa a escolha e volta ao padrão (`VITE_API_URL` ou `http://localhost:8080`) |

**Como funciona** (`frontend/src/services/api.js`):

1. Se a URL tiver `?api=`, o valor é validado (apenas `http`/`https`) e salvo no `sessionStorage` da aba.
2. A escolha continua valendo ao navegar entre `/login`, `/servicos`, `/cadastro` etc., mesmo depois que o parâmetro some da barra de endereço.
3. Sem o parâmetro, vale o que está salvo na sessão ou, por padrão, `VITE_API_URL` / `http://localhost:8080`.
4. Cada aba tem sua própria sessão: dá para deixar uma aba no Java e outra no Node, lado a lado.

**Como provar qual backend respondeu:** abra o DevTools (F12) → aba **Network**, clique em qualquer requisição para `/api/...` e veja em *Response Headers*:

```text
X-Backend-Engine: Spring-Boot     ← backend Java (porta 8080)
X-Backend-Engine: Node-Express    ← backend Node.js (porta 3000)
```

Os dois backends enviam esse header em todas as respostas, inclusive nas de erro, e o liberam no CORS via `Access-Control-Expose-Headers`. Assim o JavaScript também consegue lê-lo (`resposta.headers.get("X-Backend-Engine")`). O console do navegador ainda registra, ao carregar a página, a linha `[api] Backend em uso: ...`.

> 💡 **Roteiro sugerido para a apresentação:** cadastre um cliente usando o Node (`?api=http://localhost:3000`), troque para o Java (`?api=http://localhost:8080`), faça login com o mesmo usuário e mostre as solicitações salvas por um backend sendo lidas pelo outro. Os dois compartilham o banco e o formato de senha (BCrypt).

### Versão AV1 (estática)

Abra `av1/index.html` no navegador (ou use o *Live Server* do VS Code).

---

## 👨‍💻 Autor

Desenvolvido por **Arthur Barros**:

* **GitHub:** [@Arthurbarros1](https://github.com/Arthurbarros1)
* **LinkedIn:** [arthur-meirinho](www.linkedin.com/in/arthur-meirinho)

---

## 📄 Licença

Este projeto é distribuído sob os termos da licença **MIT**. Consulte o arquivo `LICENSE` para mais detalhes.