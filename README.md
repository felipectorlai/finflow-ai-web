# Finflow Web

Front-end do **Finflow**, app de controle financeiro pessoal. É um PWA (Progressive Web App) responsivo, pensado para funcionar bem no iPhone e no PC, e que pode ser instalado na tela inicial do celular.

Ele consome a [finflow-ai-api](https://github.com/felipectorlai/finflow-ai-api) (Node/TypeScript, Express, Prisma e PostgreSQL).

## Tecnologias

- [React 19](https://react.dev/) com TypeScript
- [Vite](https://vite.dev/) para desenvolvimento e build
- [React Router](https://reactrouter.com/) para as rotas
- [vite-plugin-pwa](https://vite-pwa-org.netlify.app/) para manifest e service worker (PWA)
- [oxlint](https://oxc.rs/) para lint

## Pré-requisitos

- Node.js 20.19+ ou 22.12+ (recomendado: 22 LTS)
- npm (vem com o Node)
- A `finflow-ai-api` rodando localmente (por padrão em `http://localhost:3333`)

## Como rodar

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Crie o arquivo `.env` a partir do exemplo e ajuste a URL da API se precisar:

   ```bash
   cp .env.example .env
   ```

   No Windows (PowerShell): `Copy-Item .env.example .env`

3. Suba o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

4. Abra http://localhost:5173 no navegador. A tela inicial mostra se a API está online (ela consulta `GET /health`).

> Se a API aparecer como offline, confira se ela está rodando e se o `CORS_ORIGIN` do `.env` da API inclui `http://localhost:5173`.

### Testar no iPhone pela rede local

Com o PC e o iPhone no mesmo Wi-Fi:

```bash
npm run dev -- --host
```

O Vite mostra um endereço `Network` (ex.: `http://192.168.0.10:5173`). Abra no Safari do iPhone. Nesse caso, use o IP do PC também em `VITE_API_URL` e no `CORS_ORIGIN` da API.

## Scripts

| Comando           | O que faz                                              |
| ----------------- | ------------------------------------------------------ |
| `npm run dev`     | Servidor de desenvolvimento com recarga automática     |
| `npm run build`   | Checa os tipos (TypeScript) e gera o build em `dist/`  |
| `npm run preview` | Serve o build de `dist/` localmente para testar        |
| `npm run lint`    | Roda o oxlint no código                                |

> O service worker do PWA só é gerado no build. Para testar a instalação como app, use `npm run build` e depois `npm run preview`.

## Variáveis de ambiente

| Variável       | Descrição                 | Padrão                  |
| -------------- | ------------------------- | ----------------------- |
| `VITE_API_URL` | URL base da finflow-ai-api | `http://localhost:3333` |

## Estrutura

```
finflow-ai-web/
├── public/              # Arquivos estáticos (ícone)
├── src/
│   ├── components/      # Componentes reutilizáveis
│   ├── lib/
│   │   └── api.ts       # Cliente HTTP da API
│   ├── pages/
│   │   └── Home.tsx     # Tela inicial
│   ├── App.tsx          # Rotas
│   ├── main.tsx         # Ponto de entrada
│   └── index.css        # Estilos globais
├── .env.example
├── index.html
├── vite.config.ts       # Config do Vite e do PWA
└── package.json
```
