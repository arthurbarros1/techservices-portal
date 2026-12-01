# 💻 TechServices Portal

> Aplicação **Full-Stack** corporativa (React + Java Spring Boot + Node.js + PostgreSQL) para a gestão e contratação de serviços de Tecnologia da Informação — evolução da versão estática original em HTML5, CSS3 e JavaScript Vanilla (AV1).

[![HTML5](https://img.shields.io/badge/HTML5-Semântico-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#)
[![CSS3](https://img.shields.io/badge/CSS3-Moderno-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](#)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)](#)
[![Java](https://img.shields.io/badge/Java-17%2B-007396?style=for-the-badge&logo=java&logoColor=white)](#)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)](#)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](#)
[![Express](https://img.shields.io/badge/Express-5-000000?style=for-the-badge&logo=express&logoColor=white)](#)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](#)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white)](#)
[![Licença](https://img.shields.io/badge/Licença-MIT-green?style=for-the-badge)](#)

---

## 📌 Visão Geral do Projeto

O **TechServices Portal** é uma aplicação **Full-Stack** corporativa composta por uma interface SPA em **React** (Vite + Hooks), persistência em **PostgreSQL** e **duas APIs REST equivalentes**: uma em **Java Spring Boot** (Spring Data JPA) e outra em **Node.js + Express**. As duas expõem exatamente os mesmos endpoints, contratos e mensagens de erro, compartilham o mesmo banco de dados e podem rodar ao mesmo tempo. O frontend alterna entre elas apenas pela URL do navegador.

O sistema simula o ecossistema digital de uma empresa de serviços de TI, abrangendo desde a presença institucional e comunicação com clientes até fluxos completos de autenticação, troca de senha, cadastro de clientes e de serviços, validações avançadas de dados cadastrais e um carrinho de solicitações persistido no banco de dados.

O projeto nasceu na avaliação acadêmica **AV1** como um site estático construído com tecnologias web nativas (HTML5, CSS3 e JavaScript Vanilla), demonstrando os fundamentos da web: **estruturação semântica, cascata e especificidade de estilos, manipulação de DOM e validações algorítmicas**. Essa versão original foi preservada integralmente como marco histórico na pasta [`/av1`](av1/). Na **AV2**, o portal evoluiu para a arquitetura Full-Stack atual, organizada nas pastas [`/frontend`](frontend/), [`/backend`](backend/) e [`/backend-node`](backend-node/), mantendo o layout e a identidade visual da AV1.

---

## 🚀 Demonstração Online

Acesse a **versão estática original (AV1)** diretamente pelo navegador:

👉 **[https://arthurbarros1.github.io/techservices-portal/av1/](https://arthurbarros1.github.io/techservices-portal/av1/)**

> ⚠️ **Atenção:** o GitHub Pages hospeda apenas arquivos estáticos, por isso o link acima exibe somente a versão da AV1 (HTML, CSS e JavaScript puro). A aplicação Full-Stack da AV2 (React + Spring Boot/Node.js + PostgreSQL) depende de servidores de API e de um banco de dados e deve ser executada localmente, com o PostgreSQL em container via Docker Compose. Consulte a seção [Como Rodar o Projeto Localmente](#-como-rodar-o-projeto-localmente).

---

## 🖥️ Arquitetura das Páginas e Funcionalidades

O portal é composto por **6 páginas interligadas**: as 5 da AV1, reescritas em React, e a nova página de cadastro de serviços da AV2. Todas mantêm a mesma coerência visual, tipográfica e de paleta de cores da AV1, com os mesmos arquivos CSS.

### 1. Página Institucional (`/` — `Home.jsx` · AV1: `index.html`)
* **Header:** Identidade visual, logotipo da empresa e menu de navegação que muda conforme a sessão: *Entrar* e *Cadastrar* para visitantes; *Serviços*, *Novo serviço* e *Sair* para clientes autenticados.
* **Apresentação e Mídia:** Seção de história da empresa e vídeo institucional incorporado via *streaming* do YouTube.
* **Galeria de Fotos:** Grade responsiva com instalações físicas e equipe técnica da empresa.
* **Vitrine de Serviços:** Apresentação visual das soluções de TI oferecidas.
* **Corpo Diretivo:** Tabela estruturada contendo cargos, nomes e mini currículos dos fundadores.
* **Container de Rolagem Automática:** Área técnica demonstrando o uso de `overflow: auto` para conteúdos longos sem quebrar o grid principal.
* **Efeito de surgimento das seções:** Na AV1 era feito com JavaScript; agora usa somente CSS (*scroll-driven animations*).
* **Footer:** Canais de atendimento (telefone fixo, WhatsApp corporativo e link direto `mailto`), endereço físico e mostruário das formas de pagamento aceitas (Pix, cartões de crédito/débito e boleto).

### 2. Autenticação de Clientes (`/login` — `Login.jsx` · AV1: `login.html`)
* Layout dividido (painel visual + formulário), idêntico ao da AV1.
* Validação de formato de e-mail e senha obrigatória **antes** de chamar a API.
* Autenticação real via `POST /api/auth/login`, com feedback de sucesso/erro e redirecionamento para a área do cliente.
* Botão **Limpar** com reset completo do formulário.
* Rotas de navegação direta para cadastro e troca de senha.

### 3. Redefinição de Credenciais (`/troca-senha` — `TrocaSenha.jsx` · AV1: `troca-senha.html`)
* Campos de e-mail, **senha atual**, nova senha e confirmação. A senha atual é conferida pelo backend antes da troca.
* Painel de regras que se marcam em tempo real conforme a digitação:
  * Mínimo de 6 caracteres.
  * Pelo menos 1 caractere numérico (0-9).
  * Pelo menos 1 letra maiúscula (A-Z).
  * Pelo menos 1 caractere especial permitido: `@` `#` `$` `%` `&` `*` `!` `?` `/` `\` `|` `-` `_` `+` `.` `=`.
  * **Bloqueio explícito** de caracteres proibidos: `¨` `{` `}` `[` `]` `´` `` ` `` `~` `^` `:` `;` `<` `>` `,` `"` `'`.
* Validação da confirmação e de "nova senha diferente da atual" antes do envio para `PUT /api/auth/password`. Após o sucesso, a sessão é encerrada e o usuário volta ao login.

### 4. Cadastro de Novos Clientes (`/cadastro` — `CadastroCliente.jsx` · AV1: `cadastro.html`)
* Coleta completa de dados cadastrais: nome completo, e-mail/login, senhas com confirmação, CPF, data de nascimento, telefone/WhatsApp, estado civil e grau de escolaridade.
* **Validações rigorosas no React, antes do envio:**
  * **Nome Próprio:** Mínimo de duas palavras, primeira palavra com pelo menos 2 caracteres e proibição de caracteres especiais.
  * **CPF:** Aplicação de máscara em tempo real (`NNN.NNN.NNN-NN`), restrição exclusiva a dígitos numéricos e validação matemática real dos dois dígitos verificadores (módulo 11).
  * **Maioridade:** Cálculo dinâmico comparando a data de nascimento informada com a data atual (mínimo de 18 anos completos).
  * **Telefone/WhatsApp:** Máscara e validação de formato nacional (campo opcional, mas com validação estrita se preenchido).
  * **Senha:** Mesmas regras de composição da troca de senha.
  * **Valores Padrão:** Radio button pré-selecionado em `Solteiro(a)` e select box em `2º grau completo`.
* Envio para `POST /api/clientes`. Se o login já existir, o backend responde **409** e o campo de e-mail é destacado.

### 5. Carrinho de Solicitações de Serviço (`/servicos` — `Servicos.jsx` · AV1: `servicos.html`) — *rota protegida*
* **Identificação:** Nome e e-mail do cliente autenticado, vindos do backend.
* **Nova Solicitação:**
  * Combo box com o catálogo carregado de `GET /api/servicos`.
  * Atualização imediata do preço e do prazo de execução do serviço escolhido.
  * Cálculo da data prevista de atendimento (data corrente + prazo em dias).
  * Status inicial padronizado como `EM ELABORAÇÃO` e número sequencial no formato `AAAA-NNNN`.
* **Tabela de Solicitações:**
  * Lista carregada de `GET /api/solicitacoes/{login}`, em ordem cronológica crescente e com *badges* de status.
  * Inclusão e remoção (botão **Excluir**) de itens no carrinho, com total calculado e aviso de "alterações não salvas".
  * Botão **Salvar solicitações**, que envia a lista completa via `PUT /api/solicitacoes/{login}`, e botão **Descartar alterações**, que recarrega a lista do servidor.

### 6. Cadastro de Serviços de TI (`/servicos/novo` — `CadastroServico.jsx`) — *nova na AV2, rota protegida*
* Formulário com nome, descrição, preço (R$) e prazo de atendimento (dias).
* **Validação obrigatória de todos os campos no React** antes do envio: nome com 3 a 100 caracteres; descrição com 10 a 500 caracteres e contador; preço maior que zero com até 2 casas decimais (aceita `1500,00`, `1.500,00` ou `1500.00`); prazo inteiro de 1 a 365 dias.
* Envio para `POST /api/servicos`. O código do serviço é gerado pelo banco (autoincremento).
* Tabela do catálogo atualizada após cada cadastro.

---

## 🛠️ Tecnologias e Conceitos Aplicados

### AV1 — Fundamentos da Web (pasta `/av1`)

| Tecnologia | Finalidade e Conceitos Demonstrados |
| :--- | :--- |
| **HTML5 Semântico** | Uso de `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<figure>`, formulários acessíveis e tabelas estruturadas; ausência de tags obsoletas. |
| **CSS3 Avançado** | Arquitetura modular, variáveis CSS (`:root`), Flexbox e CSS Grid para alinhamento e diagramação, controle de rolagem (`overflow: auto`) e tipografia hierárquica. |
| **Cascata e Especificidade** | Demonstração prática dos níveis de estilo: CSS externo (`assets/css/`), estilos na tag `<style>` e sobrescrita controlada via atributo `style="..."` *inline*. |
| **JavaScript Vanilla** | Manipulação direta do DOM, eventos de formulário, regex de validação, cálculos temporais com `Date()`, algoritmo do dígito verificador de CPF e operações dinâmicas em tabelas. |

### AV2 — Frontend (pasta `/frontend`)

| Tecnologia | Finalidade e Conceitos Demonstrados |
| :--- | :--- |
| **React 18** | Componentização: um componente principal por página e subcomponentes reutilizáveis. Estado controlado **exclusivamente por Hooks** (`useState`, `useEffect`, `useContext`, hooks personalizados). |
| **React Router 6** | Rotas da SPA, rotas protegidas por sessão e leitura do parâmetro `?api=` (`useSearchParams`). |
| **Vite 5** | Servidor de desenvolvimento e build de produção. |
| **Fetch API** | Cliente HTTP em `services/api.js`, com tratamento padronizado de erros e URL do backend configurável em tempo de execução. |
| **CSS3 da AV1** | Os mesmos arquivos de estilo da AV1, reaproveitados sem alteração, mais `app.css` com os complementos da AV2. |
| **Zero acesso ao DOM** | Nenhum `document.*`, `innerHTML`, `querySelector` ou similar. Tudo é controlado por JSX e Hooks (único ponto de contato: o `getElementById("root")` que monta o React). |

### AV2 — Backend Java (pasta `/backend`)

| Tecnologia | Finalidade e Conceitos Demonstrados |
| :--- | :--- |
| **Java 17+ / Spring Boot 3.4** | API REST em camadas: *controllers*, *services*, *repositories*, DTOs (*records*) e tratamento global de exceções. |
| **Spring Data JPA / Hibernate** | Mapeamento das entidades `Cliente`, `ServicoTI` e `SolicitacaoServicoTI`, criação automática das tabelas e transações (`@Transactional`). |
| **Bean Validation** | Validação declarativa dos dados de entrada, com mensagens em português. |
| **Spring Security Crypto (BCrypt)** | Hash das senhas. A senha nunca é armazenada nem devolvida em texto puro. |
| **CORS + filtro de identificação** | Libera o frontend React e envia o header `X-Backend-Engine: Spring-Boot` em todas as respostas. |
| **Maven Wrapper** | Build sem precisar do Maven instalado (`mvnw` / `mvnw.cmd`). |
| **JUnit 5 + MockMvc + H2** | Testes de integração de todos os endpoints com banco em memória. |

### AV2 — Backend Node.js (pasta `/backend-node`)

| Tecnologia | Finalidade e Conceitos Demonstrados |
| :--- | :--- |
| **Node.js 20+ / Express 5** | API REST espelho do backend Java: mesmas rotas, contratos, status HTTP e mensagens de erro. |
| **pg (node-postgres)** | Pool de conexões e transações explícitas (`BEGIN` / `COMMIT` / `ROLLBACK`) sobre o mesmo banco do Java. |
| **bcryptjs** | Hash BCrypt compatível com o Spring: um cliente cadastrado por um backend faz login pelo outro. |
| **cors + dotenv** | Liberação do frontend, header `X-Backend-Engine: Node-Express` e configuração por variáveis de ambiente (`.env`). |
| **node:test** | Testes de integração nativos do Node, espelhando os testes do Java. |

### AV2 — Infraestrutura

| Tecnologia | Finalidade e Conceitos Demonstrados |
| :--- | :--- |
| **PostgreSQL 16** | Banco relacional compartilhado pelos dois backends. |
| **Docker Compose** | Sobe o PostgreSQL em container na porta **5434** do host, sem conflitar com um PostgreSQL nativo na 5432. |

---

## 🚀 AV2 — Evolução Full Stack (React + Spring Boot + Node.js)

Na AV2 o portal passou a ter persistência real: o frontend foi reescrito em **React (Vite)** com Hooks e consome uma **API REST** disponível em duas implementações equivalentes, **Spring Boot (porta 8080)** e **Node.js/Express (porta 3000)**, ambas sobre o mesmo banco **PostgreSQL**. O site estático da AV1 foi preservado em [`av1/`](av1/).

### Banco de Dados

| Tabela | Colunas principais | Chaves |
| :--- | :--- | :--- |
| `cliente` | `nome`, `login` (único), `senha` (hash BCrypt), `cpf`, `data_nascimento`, `telefone`, `estado_civil`, `escolaridade` | PK `id` (autoincremento) |
| `servico_ti` | `nome`, `descricao`, `preco`, `prazo_dias` | PK `id` (inteiro com autoincremento) |
| `solicitacao_servico_ti` | `numero`, `data_pedido`, `status`, `preco_cobrado`, `data_prevista` | PK `id` · FK `cliente_id` → `cliente` · FK `servico_ti_id` → `servico_ti` |

As tabelas são criadas automaticamente pelo backend que subir primeiro: o Hibernate no Java ou um `CREATE TABLE IF NOT EXISTS` equivalente no Node. O outro reaproveita as mesmas tabelas. Na primeira execução, o catálogo inicial com 5 serviços da AV1 é inserido.

### Endpoints da API

Os endpoints são idênticos nos dois backends:

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `POST` | `/api/auth/login` | Recebe `{login, senha}` e retorna `true`/`false`. |
| `PUT` | `/api/auth/password` | Recebe `{login, senhaAtual, novaSenha}`; valida a atual (401 se não conferir) e grava a nova. |
| `POST` | `/api/clientes` | Cadastra cliente (201); **409** se o login já existir. |
| `POST` | `/api/servicos` | Cadastra serviço de TI (201; id por autoincremento). |
| `GET` | `/api/servicos` | Lista todos os serviços de TI (ordenados por nome). |
| `GET` | `/api/solicitacoes/{login}` | Lista as solicitações do cliente em ordem cronológica (404 se o cliente não existir). |
| `PUT` | `/api/solicitacoes/{login}` | Recebe a lista completa; remove as antigas do cliente e grava a nova em **uma única transação** (em caso de erro, nada é alterado). |
| `GET` | `/api/clientes/{login}` | *Auxiliar:* nome do cliente para o painel (sem senha). |

Todos os erros seguem o mesmo formato, nos dois backends:

```json
{ "timestamp": "...", "status": 409, "erro": "Conflict", "mensagem": "Já existe um cliente cadastrado com o login maria@exemplo.com.", "campos": null }
```

Dados inválidos retornam **400** com as mensagens por campo em `campos`. Rota inexistente retorna **404**, método não suportado **405** e erro inesperado **500**, sempre no formato acima. As senhas são gravadas com **BCrypt**, e as regras de composição da AV1 também são validadas no servidor.

### Páginas React

| Rota | Página | API consumida |
| :--- | :--- | :--- |
| `/` | Institucional (Home) | — |
| `/login` | Login | `POST /api/auth/login` |
| `/troca-senha` | Troca de senha | `PUT /api/auth/password` |
| `/cadastro` | Cadastro de cliente | `POST /api/clientes` |
| `/servicos` | Carrinho / solicitações (protegida) | `GET /api/servicos`, `GET /api/clientes/{login}`, `GET` e `PUT /api/solicitacoes/{login}` |
| `/servicos/novo` | Cadastro de serviço de TI (protegida) | `POST` e `GET /api/servicos` |

Todo o estado é controlado por Hooks (`useState`, `useEffect`, `useContext` e `useSearchParams` do React Router). Não há nenhum acesso ao DOM pelo JavaScript, além do `getElementById("root")` que monta o React. O efeito de surgimento das seções da Home, que na AV1 usava JavaScript, agora é feito só com CSS (*scroll-driven animations*).

---

## 📁 Estrutura do Projeto

```bash
techservices-portal/
├── frontend/                     # SPA — React 18 + Vite 5 + React Router 6
│   ├── public/img/               # Imagens e favicon da AV1
│   ├── src/
│   │   ├── components/
│   │   │   ├── auth/             # Painel visual do login e regras de senha
│   │   │   ├── cadastro/         # Estado civil (radio) e escolaridade (select)
│   │   │   ├── home/             # Hero, história, vídeo, galeria, vitrine, fundadores
│   │   │   ├── layout/           # Header, Footer, formas de pagamento, rota protegida
│   │   │   ├── servicos/         # Tabelas, linha, badge, resumo, nova solicitação, carrinho, form de serviço
│   │   │   └── ui/               # Alerta, Campo (label + input + mensagem), Revelar
│   │   ├── context/              # Sessão do cliente logado (SessaoContext)
│   │   ├── hooks/                # useParametroApi (?api=) e useRedirecionarApos
│   │   ├── pages/                # Um componente principal por página (6 páginas)
│   │   ├── services/api.js       # Cliente HTTP (fetch) e escolha do backend
│   │   ├── styles/               # CSS da AV1 (global, auth, home, services) + app.css
│   │   ├── utils/                # Validadores (CPF, senha, nome, maioridade...) e formatadores
│   │   ├── App.jsx               # Rotas da aplicação
│   │   └── main.jsx              # Ponto de entrada
│   ├── .env.example              # VITE_API_URL (backend padrão)
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── backend/                      # API REST — Java 17+, Spring Boot 3, Spring Data JPA, PostgreSQL
│   ├── src/main/java/br/com/techservices/
│   │   ├── config/               # CORS, filtro X-Backend-Engine, BCrypt e carga inicial do catálogo
│   │   ├── controller/           # AuthController, ClienteController, ServicoTIController, SolicitacaoController
│   │   ├── dto/                  # Records de requisição/resposta com Bean Validation
│   │   ├── exception/            # ApiException + handler global de erros
│   │   ├── model/                # Entidades Cliente, ServicoTI, SolicitacaoServicoTI
│   │   ├── repository/           # Repositórios Spring Data
│   │   └── service/              # Regras de negócio e política de senha
│   ├── src/main/resources/       # application.properties
│   ├── src/test/                 # Testes de integração (JUnit 5 + MockMvc + H2)
│   ├── docker-compose.yml        # PostgreSQL 16 em container (porta 5434)
│   ├── mvnw / mvnw.cmd           # Maven Wrapper (não exige Maven instalado)
│   └── pom.xml
├── backend-node/                 # API espelho — Node.js 20+, Express 5, pg (mesmas rotas e banco)
│   ├── src/
│   │   ├── db/                   # Pool de conexões, transações e schema compatível com o Hibernate
│   │   ├── routes/               # auth, clientes, servicos, solicitacoes (≈ controllers)
│   │   ├── services/             # Regras de negócio, política de senha e BCrypt
│   │   ├── app.js                # Express: CORS, X-Backend-Engine, rotas e erros
│   │   ├── config.js             # Variáveis de ambiente
│   │   ├── errors.js             # Formato de erro idêntico ao do Spring
│   │   ├── validation.js         # Equivalentes das anotações Bean Validation
│   │   └── server.js             # Ponto de entrada (porta 3000)
│   ├── test/                     # Testes de integração (node:test)
│   ├── .env.example
│   ├── package.json
│   └── README.md                 # Documentação específica do backend Node
├── av1/                          # Versão estática original (HTML/CSS/JS puro)
│   ├── assets/                   # css/, img/ e js/ (auth-validators.js, services.js)
│   └── *.html                    # index, login, cadastro, troca-senha, servicos
├── .gitignore
├── LICENSE
└── README.md
```

---

## 💻 Como Rodar o Projeto Localmente

**Pré-requisitos:** Java 17+, Node.js 20+ e Docker (ou um PostgreSQL próprio).

### 1. Banco de dados

Suba o PostgreSQL em container:

```bash
cd backend
docker compose up -d
```

As credenciais padrão são `postgres` / `postgres`, banco `techservices`, em **`localhost:5434`**. O container usa a porta 5434 no host para não colidir com um PostgreSQL instalado nativamente no Windows, que costuma ocupar a 5432. Para apontar para outro banco, defina as variáveis `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` e `DB_PASSWORD` (ou `DB_URL` com a URL JDBC completa); elas valem para os dois backends. As tabelas são criadas automaticamente e o catálogo da AV1 é inserido na primeira execução.

### 2. Backend Java (porta 8080)

```bash
cd backend
./mvnw spring-boot:run        # Windows: .\mvnw.cmd spring-boot:run
./mvnw test                   # testes de integração (usam H2, não precisam do PostgreSQL)
```

### 3. Frontend (porta 5173)

```bash
cd frontend
npm install
npm run dev                   # desenvolvimento
npm run build                 # build de produção (pasta dist/)
```

Acesse <http://localhost:5173>. A URL padrão da API pode ser alterada em `frontend/.env.local` (`VITE_API_URL`, ver `.env.example`). As origens liberadas no CORS ficam em `app.cors.allowed-origins` no Java e em `CORS_ORIGINS` no Node.

### 4. Backend Node.js (porta 3000)

```bash
cd backend-node
npm install
npm start                     # ou: npm run dev (reinicia ao salvar)
```

Ele usa o mesmo banco do Spring Boot e pode rodar ao mesmo tempo que ele. Para os testes (`npm test`), use um banco separado, pois as tabelas são esvaziadas. Os detalhes estão em [`backend-node/README.md`](backend-node/README.md).

---

## 🔀 Demonstração: trocando de backend pela barra de endereço

Com o **Spring Boot na porta 8080** e o **Node.js na porta 3000** rodando ao mesmo tempo, sobre o mesmo PostgreSQL, o frontend troca de backend só pelo parâmetro `?api=` na URL. Não é preciso mexer em código nem reiniciar o Vite.

| Abra no navegador | Backend usado |
| :--- | :--- |
| <http://localhost:5173/?api=http://localhost:3000> | Node.js / Express |
| <http://localhost:5173/?api=http://localhost:8080> | Java / Spring Boot |
| <http://localhost:5173/?api=padrao> | Limpa a escolha e volta ao padrão (`VITE_API_URL` ou `http://localhost:8080`) |

**Como funciona** (`frontend/src/hooks/useParametroApi.js`, `frontend/src/hooks/useNavegacaoComApi.js` e `frontend/src/services/api.js`):

1. O parâmetro `?api=` é lido pelo React Router (`useSearchParams`), validado (apenas `http`/`https`) e salvo no `sessionStorage` da aba.
2. O parâmetro **continua visível na barra de endereço** ao navegar entre todas as páginas (Home, Login, Cadastro, Troca de Senha, Serviços e Cadastro de Serviço): os links (`LinkApi`), os redirecionamentos (`NavigateApi`) e as navegações por código (`useNavegarComApi`) acrescentam o `?api=` automaticamente. Se a pessoa abrir uma rota sem o parâmetro, ele é recolocado na URL a partir da sessão.
3. Sem o parâmetro, vale o que está salvo na sessão ou, por padrão, `VITE_API_URL` / `http://localhost:8080`.
4. Cada aba tem sua própria sessão: dá para deixar uma aba no Java e outra no Node, lado a lado.

**Como provar qual backend respondeu:** abra o DevTools (F12) → aba **Network**, clique em qualquer requisição para `/api/...` e veja em *Response Headers*:

```text
X-Backend-Engine: Spring-Boot     ← backend Java (porta 8080)
X-Backend-Engine: Node-Express    ← backend Node.js (porta 3000)
```

Os dois backends enviam esse header em todas as respostas, inclusive nas de erro, e o liberam no CORS via `Access-Control-Expose-Headers`. Assim o JavaScript também consegue lê-lo (`resposta.headers.get("X-Backend-Engine")`). O console do navegador ainda registra a linha `[api] Backend em uso: ...`.

> 💡 **Roteiro sugerido para a apresentação:** cadastre um cliente usando o Node (`?api=http://localhost:3000`), troque para o Java (`?api=http://localhost:8080`), faça login com o mesmo usuário e mostre as solicitações salvas por um backend sendo lidas pelo outro. Os dois compartilham o banco e o formato de senha (BCrypt).

### Versão AV1 (estática)

Abra `av1/index.html` no navegador (ou use o *Live Server* do VS Code).

---

## 👨‍💻 Autor

Desenvolvido por **Arthur Barros**:

* **GitHub:** [@Arthurbarros1](https://github.com/Arthurbarros1)
* **LinkedIn:** [arthur-meirinho](https://www.linkedin.com/in/arthur-meirinho)

---

## 📄 Licença

Este projeto é distribuído sob os termos da licença **MIT**. Consulte o arquivo `LICENSE` para mais detalhes.
