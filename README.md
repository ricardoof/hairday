# HairDay

Aplicação de agendamento para salões de beleza e barbearias. Permite marcar atendimentos por data e horário e consultar a agenda do dia, dividida em manhã, tarde e noite.

Projeto desenvolvido durante a formação em React da [Rocketseat](https://www.rocketseat.com.br/).

**🔗 Deploy:** [hairday-virid.vercel.app](https://hairday-virid.vercel.app/)

![Tela do HairDay](public/screenshot.png)

## Funcionalidades

- Agendar um atendimento informando data, horário e nome do cliente
- Horários organizados por período (manhã, tarde e noite)
- Horários já ocupados na data escolhida ficam indisponíveis
- Agenda com os atendimentos do dia selecionado, separados por período
- Exclusão de agendamentos
- Dados salvos no `localStorage` do navegador, mantidos ao recarregar a página

## Tecnologias

- [React](https://react.dev/) com [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [use-local-storage](https://github.com/nas5w/use-local-storage) para persistir os agendamentos
- [React Router](https://reactrouter.com/)

## Como rodar localmente

Pré-requisito: [Node.js](https://nodejs.org/) instalado.

```bash
git clone https://github.com/ricardoof/hairday.git
cd hairday
npm install
npm run dev
```

A aplicação fica disponível em `http://localhost:5173`.

## Estrutura

```
src/
├── assets/           # Ícones e imagens (SVG)
├── components/       # Componentes reutilizáveis (Button, Input, Text, TimeSelect...)
├── core-components/  # Seções da página (Header, Scheduling, Agenda)
├── helpers/          # Funções utilitárias (getPeriod)
├── hooks/            # Hooks de agendamentos e localStorage
├── models/           # Tipos e constantes (Schedule)
└── pages/            # Páginas
```
