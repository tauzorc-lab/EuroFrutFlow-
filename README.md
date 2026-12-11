# EuroFrutFlow

<p align="center">
  <img src="src/app/favicon.ico" alt="Logo EuroFrutFlow" width="100" />
</p>

Landing page institucional e comercial da **EuroFrut Flow** (Grupo EuroFrut), desenvolvida para a **Tauzor**.

A aplicação apresenta o fluxo operacional, trajetória institucional, padrão de qualidade, catálogo interativo de frutas, atuação em exportação e atendimento comercial, com suporte a internacionalização (**PT / EN / ES**).

## Tecnologias

- **Next.js 16.4** (App Router, Turbopack, Cache Components e React Compiler)
- **React 19** + **TypeScript 5**
- **Tailwind CSS 4** (`@tailwindcss/turbopack`)
- **Motion** (`motion`) e **Lucide React** (`lucide-react`)
- **ESLint 9** (`eslint-config-next`)

## Pré-requisitos

- **Node.js `>= 20.9.0`** (confira com `node -v`)
- **npm** (instalado junto com o Node.js)
- **Git**
- **Acesso à internet** no build e na navegação (download de fontes via `next/font/google`, mapa incorporado do Google Maps e imagem remota na seção de exportação)

## Como recriar o ambiente (Desenvolvimento)

```bash
git clone https://github.com/aciolidev/EuroFrutFlow.git
cd EuroFrutFlow
npm ci
npm run dev
```

> Também é possível usar `npm install` no lugar de `npm ci`, mas `npm ci` reproduz exatamente as versões travadas em `package-lock.json`.

Acesse [http://localhost:3000](http://localhost:3000) no navegador.

## Variáveis de ambiente, chaves de API e serviços de IA

- **Variáveis obrigatórias:** **nenhuma**. O projeto não exige arquivo `.env` nem chaves de API para executar ou gerar build no estado atual.
- **Serviços de Inteligência Artificial:** a aplicação é um front-end institucional em Next.js e **não utiliza serviços ou APIs de IA em tempo de execução** — portanto, não há chaves de API de IA para configurar. O uso de IA ocorreu apenas como apoio no desenvolvimento, registrado em [docs/PROMPTS.md](docs/PROMPTS.md).
- **Integrações externas atuais (sem API Key):**
  - **Google Fonts:** carregado em tempo de build via `next/font/google`.
  - **Google Maps:** mapa incorporado via `iframe` público em `src/components/CommercialContact.tsx` (sem chave de API).
- **Caso novas integrações (como APIs de IA ou envio de formulários) sejam adicionadas:**
  1. Crie um arquivo `.env.local` na raiz do projeto (já ignorado pelo `.gitignore`).
  2. Defina as chaves secretas apenas em variáveis de servidor (sem prefixo `NEXT_PUBLIC_`) e use `NEXT_PUBLIC_` somente para valores públicos necessários no navegador.
  3. Reconfigure as mesmas variáveis no provedor de hospedagem antes do deploy.

## Ajustes recomendados antes de produção

- **WhatsApp comercial:** substitua o número placeholder (`phone=0000000`) em `src/lib/whatsapp.ts` (`WHATSAPP_URL`) pelo número real no formato `DDI + DDD + número` (somente dígitos, ex.: `5511999999999`).
- **Formulário comercial:** o formulário em `src/components/CommercialContact.tsx` exibe apenas uma confirmação visual (`<dialog>`) sem persistência ou envio real; conecte-o a uma API/serviço de e-mail caso precise capturar leads.
- **E-mail comercial:** confirme o endereço `comercial@eurofruit.com.br` em `src/components/Footer.tsx`.

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento (`next dev`) |
| `npm run build` | Gera o build otimizado de produção (`next build`) — execute antes de abrir PR ou implantar |
| `npm run start` | Inicia o servidor de produção (`next start`, exige `npm run build` prévio) |
| `npm run lint` | Executa a análise estática de código com ESLint (`eslint`) |

## Guia de implantação (Deploy)

### Opção 1: Vercel (recomendado)

1. Importe o repositório `aciolidev/EuroFrutFlow` na [Vercel](https://vercel.com/).
2. Mantenha as configurações padrão detectadas para **Next.js**:
   - **Install Command:** `npm ci` (ou `npm install`)
   - **Build Command:** `npm run build`
   - **Node.js Version:** `20.x` ou superior (`>= 20.9.0`)
3. **Environment Variables:** nenhuma variável é necessária atualmente.
4. Clique em **Deploy**.

### Opção 2: Servidor Node.js (VPS / VM / Container)

No servidor com Node.js `>= 20.9.0`:

```bash
git clone https://github.com/aciolidev/EuroFrutFlow.git
cd EuroFrutFlow
npm ci
npm run build
PORT=3000 npm run start
```

> Em produção, recomenda-se rodar atrás de um proxy reverso (Nginx/Caddy) com HTTPS e gerenciador de processos (como `systemd` ou `pm2`).

## Estrutura do projeto

```text
├── docs/
│   └── PROMPTS.md       # Histórico documentado dos prompts utilizados com IA no desenvolvimento
├── public/images/       # Logo, fotos de frutas e ícones SVG
├── src/
│   ├── app/             # Layout raiz, página principal e estilos globais
│   ├── components/      # Seções da landing page (Hero, Catálogo, Contato, etc.)
│   ├── i18n/            # Traduções (PT, EN, ES), hook de idioma e sincronização
│   └── lib/             # Configurações compartilhadas (link do WhatsApp)
├── next.config.ts       # Configuração do Next.js (Turbopack, React Compiler, Cache Components)
└── package.json         # Dependências e scripts do projeto
```

## Documentação adicional

- [Histórico de prompts (docs/PROMPTS.md)](docs/PROMPTS.md): registro cronológico dos prompts utilizados com o Claude durante o desenvolvimento da landing page, relacionados aos commits do repositório.
