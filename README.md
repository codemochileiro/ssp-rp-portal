# Portal SSP RP

Interface estática inicial do Portal SSP RP, destinada exclusivamente a um ambiente fictício de roleplay.

## Publicação no Cloudflare Pages

- Framework preset: None
- Build command: deixar vazio
- Build output directory: `.`
- Root directory: `/` (padrão)

O arquivo inicial é `index.html`.

## Estado atual

Esta versão publica somente a interface visual. O formulário de acesso é um placeholder e **não autentica usuários** nem consulta dados do bot.

## Integração necessária antes de uso administrativo

A API hospedada na Square Cloud deverá implementar autenticação individual e autorização por função/unidade. Recomenda-se sessão por cookie `HttpOnly; Secure; SameSite`, proteção CSRF quando aplicável, CORS restrito ao domínio Pages e endpoints autenticados. Não colocar token administrativo, token Discord ou segredo de API no JavaScript, HTML, repositório ou armazenamento do navegador.

## Segurança

Não inclua arquivos `.env`, tokens, senhas, banco de dados ou dados pessoais neste repositório.