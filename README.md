# Sistema de Gerenciamento de Colaboradores

Sistema completo de gerenciamento de colaboradores com dois níveis de acesso administrativo.

## 🚀 Funcionalidades

### Admin Master
- ✅ Cadastrar colaboradores
- ✅ Gerenciar colaboradores (visualizar, editar, excluir)
- ✅ Criar novos Admin de Cadastro
- ✅ Visualizar logs completos do sistema
- ✅ Acesso ao painel de administração
- ✅ Configurações de perfil

### Admin de Cadastro
- ✅ Cadastrar colaboradores
- ✅ Gerenciar colaboradores (visualizar, editar, excluir)
- ✅ Configurações de perfil

## 📋 Pré-requisitos

- Node.js 18+ instalado
- npm ou pnpm

## 🔧 Instalação

1. Instale as dependências:
```bash
npm install
```

2. Inicialize o banco de dados:
```bash
npm run db:init
```

3. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

4. Acesse http://localhost:3000

## 🔐 Credenciais Padrão

**Admin Master:**
- Email: `admin@sistema.com`
- Senha: `admin123`

## 🗂️ Estrutura do Projeto

```
├── app/                    # Páginas Next.js
│   ├── api/               # API Routes
│   ├── admin/             # Painel Admin Master
│   ├── dashboard/         # Dashboard principal
│   ├── login/             # Tela de login
│   └── settings/          # Configurações
├── components/            # Componentes React
│   └── ui/               # Componentes UI (shadcn)
├── lib/                   # Bibliotecas e utilitários
│   ├── auth.ts           # Autenticação
│   ├── collaborators.ts  # Gerenciamento de colaboradores
│   ├── db.ts             # Banco de dados
│   ├── logs.ts           # Sistema de logs
│   └── session.ts        # Gerenciamento de sessão
└── scripts/              # Scripts utilitários
    └── init-db.js        # Inicialização do banco
```

## 🎨 Tecnologias

- **Next.js 14** - Framework React
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **shadcn/ui** - Componentes UI
- **SQLite** (better-sqlite3) - Banco de dados
- **bcryptjs** - Hash de senhas
- **jose** - JWT para sessões

## 📝 Fluxo do Sistema

1. **Login** → Validação de credenciais
2. **Dashboard** → Diferenciado por tipo de usuário
3. **Cadastro de Colaboradores** → Com registro automático de logs
4. **Gerenciamento** → Editar, visualizar e excluir
5. **Painel Admin** (Master) → Logs e criação de admins
6. **Configurações** → Alterar dados e senha

## 🔒 Segurança

- Senhas criptografadas com bcrypt
- Sessões JWT com httpOnly cookies
- Validação de permissões em todas as rotas
- Proteção contra SQL injection

## 📄 Licença

Este projeto é privado e confidencial.
