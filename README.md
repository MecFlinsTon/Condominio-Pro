# Condominio Pro

Aplicacao Web para gerenciamento de condominios. O sistema simula uma plataforma comercial para administradoras, com dados locais, perfis de acesso, dashboards e regras de negocio integradas.

## Funcionalidades

- Login por perfil: administrador, sindico, morador e prestador.
- Controle de acesso por rota e menu.
- Gestao de condominios, unidades, moradores, prestadores, chamados, reservas, despesas e comunicados.
- Dashboard com indicadores calculados a partir dos dados armazenados.
- Relatorios de chamados por categoria, despesas por categoria e chamados por condominio.
- Persistencia em `localStorage`.
- Estados de tela para dados vazios, erro, sucesso e acesso restrito.
- Interface responsiva para desktop, tablet e mobile.

## Usuarios de demonstracao

Use qualquer e-mail e senha abaixo na tela de login:

- Login: `admin@condominio.com` - senha: `administrador123`
- Login: `sindico@condominio.com` - senha: `sindico123`
- Login: `morador@condominio.com` - senha: `morador123`
- Login: `prestador@condominio.com` - senha: `prestador123`

## Regras de negocio

Chamados:

- Chamado finalizado nao volta diretamente para aberto.
- Chamados de alta prioridade aparecem destacados.
- Chamado nao pode ser atribuido a prestador inativo.
- Somente chamados atribuidos podem entrar em atendimento.
- Chamado so pode ser finalizado depois de resolvido.
- Morador sem unidade nao pode abrir chamado.

Reservas:

- Nao permite conflito de horario para a mesma area.
- Nao permite reserva em data passada.
- Nao permite reserva para usuario inexistente.
- Nao permite reserva de area inativa.
- Limita a duracao conforme a area comum.

## Arquitetura

A aplicacao usa Angular standalone components, rotas protegidas, Services e Signals.

Principais arquivos:

- `src/app/core/models.ts` - entidades do dominio.
- `src/app/core/seed-data.ts` - dados iniciais simulados.
- `src/app/core/storage.service.ts` - persistencia local.
- `src/app/core/auth.service.ts` - sessao e permissoes.
- `src/app/core/platform.service.ts` - regras de negocio e indicadores computados.
- `src/app/pages` - telas da aplicacao.

## Tecnologias

- Angular 21
- TypeScript
- Signals
- localStorage
- Vitest
- CSS responsivo

## Como executar

```bash
npm install
npm start
```

Acesse `http://localhost:4200`.

## Como testar

```bash
npm test -- --watch=false
```

Os testes cobrem regras de chamados, reservas e indicadores financeiros.

## Build

```bash
npm run build
```

Os arquivos finais ficam em `dist/condominio-app`.

## Deploy

Deploy recomendado no Netlify:

- Build command: `npm run build`
- Publish directory: `dist/condominio-app/browser`

## Links

- Site publicado: (https://condominiio-app.netlify.app/login)
- Repositorio GitHub: https://github.com/MecFlinsTon/Condominio-Pro
