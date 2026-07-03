# List Music (Frontend)

SPA em Angular 18 que consome a [Music API](https://github.com/Carlo-Melo/backend-music-teste-fox). Este repositório foi clonado como teste prático para a vaga de Desenvolvedor Fullstack Júnior na Fox Grãos — abaixo está a descrição de tudo que foi adicionado sobre a base original.

Repositório do backend (Node/Express): [backend-music-teste-fox](https://github.com/Carlo-Melo/backend-music-teste-fox)

## Tecnologias

- Angular 18 (standalone components, sem NgModules)
- Angular Material
- Tailwind CSS
- RxJS

## Funcionalidades adicionadas neste teste

- **Conexão com a API corrigida**: o projeto apontava para um backend na nuvem (Render) que hibernava por inatividade e demorava pra responder. Troquei para consumir o backend local.
- **Autenticação**: telas de login e cadastro, guarda de rota (`authGuard`) protegendo o cadastro de músicas, e interceptor HTTP que injeta o token JWT nas requisições.
- **Dono da música e visibilidade pública/privada**: só quem cadastrou uma música pode editá-la ou excluí-la. Na tela de detalhes, o dono tem um botão pra publicar/tornar a música privada, separado da edição.
- **Integração com o Spotify**: campo de busca na tela de cadastro que autopreenche cantor, gênero e capa do álbum a partir de um resultado escolhido; botão de tocar (com link direto pro Spotify) nos cards, na tabela e nos detalhes de cada música.
- **Design system "Neo-Tactile"**: tema escuro translúcido (glassmorphism) em tons de verde inspirados na identidade do Spotify, fonte Poppins, botões em formato de pílula com destaque (glow), aplicado de forma consistente em todas as telas.
- **Modal de confirmação reutilizável**: substitui os diálogos nativos do navegador (`window.confirm`) ao excluir uma música ou sair da conta.
- **Estados de carregamento e vazio**: indicador de carregamento na listagem e nos resultados da busca do Spotify, e telas amigáveis quando não há músicas cadastradas ou nenhum resultado encontrado.
- **Correção do logout**: ao sair, a página recarrega por completo, garantindo que nenhum dado do usuário anterior continue visível.

## Como rodar localmente

**1. Clone o repositório e instale as dependências**

```bash
git clone https://github.com/Carlo-Melo/list_music-teste-fox.git
cd list_music-teste-fox
npm install
```

**2. Suba o backend**

Este frontend espera o [backend-music-teste-fox](https://github.com/Carlo-Melo/backend-music-teste-fox) rodando em `http://localhost:5000` (veja o README daquele repositório para instruções).

**3. Rode o servidor de desenvolvimento**

```bash
ng serve
```

Acesse `http://localhost:4200`.

## Testes

```bash
ng test
```

Executa os testes unitários via Karma/Jasmine.

## Estrutura de pastas

```
src/app/auth/           login, cadastro, guarda de rota e interceptor JWT
src/app/music/          listagem, cadastro, detalhes, e os serviços de música/Spotify
src/app/shared/         componentes reutilizáveis (modal de confirmação)
src/app/app.component   layout raiz (toolbar, avatar do usuário, logout)
src/styles.css          tokens do design system e overrides globais
```
