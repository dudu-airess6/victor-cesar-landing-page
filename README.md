# Landing page — Victor Cesar

Landing page estática para apresentar a proposta de acompanhamento presencial de treinamento em Estância—SE. Construída com HTML semântico, CSS e JavaScript puro, sem dependências externas.

## Acesso online

[Abrir a landing page publicada](https://dudu-airess6.github.io/victor-cesar-landing-page/)

## Estrutura

- `index.html` — conteúdo, metadados, oito seções e sprite SVG local de ícones no padrão da landing da bicicletaria.
- `css/style.css` — identidade visual, layout mobile-first, estados de foco e responsividade.
- `js/script.js` — menu lateral para celular, atalhos de navegação e links do WhatsApp com mensagens contextuais.
- `assets/images/` — fotografias de Victor usadas na página.
- `assets/fonts/` — reservado para fontes locais, se fornecidas. Os ícones são SVGs locais reutilizáveis e não exigem biblioteca externa.

## Executar localmente

Abra `index.html` no navegador. Para um servidor local, use a extensão Live Server do editor ou execute `python -m http.server 8000` na pasta e acesse `http://localhost:8000`.

## Antes de publicar

1. **WhatsApp:** o número internacional de Victor está configurado em `js/script.js`. Os botões passam mensagens pré-preenchidas diferentes conforme o ponto de entrada; confirme o texto e o número antes de publicar.
2. **Fotos:** as fotos atuais estão em `assets/images/` e são usadas em `index.html` com texto alternativo, dimensões explícitas e carregamento otimizado para a imagem secundária. Confirme autorização de uso e mantenha os arquivos atualizados.
3. **Sobre e credenciais:** a página informa que a conclusão do bacharelado em Educação Física está prevista para 17/12/2026 e que ainda falta a defesa do TCC. Também informa três anos de estágio durante a formação, sem tratar esse período como atuação profissional como personal trainer. Atualize o status após a defesa. Os cursos informados estão publicados na seção “Sobre”; confirme a situação do CREF antes de acrescentar essa credencial.
4. **Depoimentos:** a seção `#depoimentos` está oculta. Para ativá-la, inclua três depoimentos autênticos com autorização de publicação (incluindo autorização para nome/foto quando usados), remova `hidden` e `aria-hidden="true"`, e estilize os itens em `css/style.css`. Não publique texto demonstrativo.
5. Revise a copy conceitual com Victor e confirme todos os detalhes profissionais e operacionais antes de publicar. Não há preços, horários ou duração de sessão na página.

## Atualizar textos e estilo

Edite diretamente as seções em `index.html`. As cores, fontes, larguras e espaçamentos estão centralizados nas variáveis CSS no início de `css/style.css`. As fontes usam famílias locais com alternativas de sistema; nenhum arquivo externo é necessário.

## Publicar no Cloudflare Pages com GitHub

1. Envie este repositório para o GitHub.
2. No painel Cloudflare, crie um projeto Pages conectado ao repositório.
3. Escolha **None** como framework preset. Como a página está na raiz, use a raiz do projeto como diretório de saída (`/`) e não configure comando de build.
4. Faça o deploy e confira a URL em celular e desktop. A cada atualização enviada ao branch conectado, o Pages cria um novo deploy.

## Pendências para publicação

- Número de WhatsApp validado.
- Fotos reais de Victor com autorização e texto alternativo.
- Revisão final da copy conceitual.
- Atualizar a formação após a defesa do TCC e confirmar os dados do CREF, caso essa informação seja publicada.
- Três depoimentos reais e autorizados, se a seção for ativada.
- Confirmação de detalhes operacionais que se queira acrescentar.

A página ainda precisa de revisão final das informações profissionais e operacionais antes da publicação.

