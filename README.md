# API Client de Produtos

Aplicação CRUD construída com Next.js (React), TypeScript, Tailwind CSS e componentes no padrão shadcn/ui. Os dados são persistidos no MockAPI.

## Recurso esperado no MockAPI

Crie um recurso chamado **produtos** com os campos:
- `nome` (String)
- `marca` (String)

O MockAPI fornece o campo `id` automaticamente. A URL final do recurso deve ficar assim:

`https://6b10a3f11d9340df4e95d5b6.mockapi.io/produtos`

## Executar localmente

1. Instale Node.js 20 ou superior.
2. Copie `.env.example` para `.env.local`.
3. A URL base já está configurada em `.env.example`: `https://6b10a3f11d9340df4e95d5b6.mockapi.io`. Copie o arquivo para `.env.local`.
4. Instale dependências e inicie:

```bash
npm install
npm run dev
```

Acesse http://localhost:3000.

## Funcionalidades

- Listar produtos (GET `/produtos`)
- Cadastrar produto (POST `/produtos`)
- Editar produto (PUT `/produtos/:id`)
- Excluir produto (DELETE `/produtos/:id`)
- Busca por nome ou marca
- Validação básica e estados de carregamento/erro
- Layout responsivo

## Publicar no GitHub e Vercel

```bash
git init
git add .
git commit -m "feat: API client de produtos"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/api-client-produtos.git
git push -u origin main
```

Na Vercel, importe o repositório, configure a variável de ambiente `NEXT_PUBLIC_MOCKAPI_URL` com a URL base do MockAPI e faça o deploy. O build é executado com `npm run build`.

> O repositório e o deploy não são criados automaticamente por este pacote. É necessário autenticar-se no GitHub e na Vercel e configurar a URL real do seu projeto MockAPI.
