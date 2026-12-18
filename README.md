# Landing page — Victor Cesar

Landing page estática para apresentar o acompanhamento presencial em Estância—SE e a consultoria online de Victor Cesar. Construída com HTML semântico, CSS e JavaScript puro, sem dependências externas.

## Acesso online

[Abrir a landing page publicada](https://dudu-airess6.github.io/victor-cesar-landing-page/)

## Estrutura

- `index.html` — conteúdo, metadados de compartilhamento, favicon, nove seções e sprite SVG local de ícones.
- `css/style.css` — identidade visual, layout mobile-first, estados de foco e responsividade.
- `js/script.js` — menu lateral para celular, atalhos de navegação e links do WhatsApp com mensagens contextuais.
- `assets/images/` — fotografias de Victor, arte de compartilhamento Open Graph e monograma VC para favicon.
- `assets/images/og-victor.svg` — arquivo-fonte da arte Open Graph; exporte-o como `og-victor-vc.png` após editar.
- `assets/fonts/` — reservado para fontes locais, se fornecidas. Os ícones são SVGs locais reutilizáveis e não exigem biblioteca externa.

## Executar localmente

Abra `index.html` no navegador. Para um servidor local, use a extensão Live Server do editor ou execute `python -m http.server 8000` na pasta e acesse `http://localhost:8000`.

## Antes de publicar

1. **WhatsApp:** o número internacional de Victor está configurado em `js/script.js`. Os botões passam mensagens pré-preenchidas diferentes conforme o ponto de entrada; confirme o texto e o número antes de publicar.
2. **Fotos:** as fotos atuais estão em `assets/images/` e são usadas em `index.html` com texto alternativo, dimensões explícitas e carregamento otimizado para a imagem secundária. Confirme autorização de uso e mantenha os arquivos atualizados.
3. **Sobre e credenciais:** a seção “Sobre” informa três anos de estágio durante a formação, sem tratar esse período como atuação profissional como personal trainer. A formação acadêmica e o CREF não são publicados enquanto não estiverem concluídos e confirmados. Os cursos informados estão publicados na seção “Sobre”.
4. **Depoimentos:** a seção `#depoimentos` exibe três relatos anônimos. O segundo foi editado para omitir idade e diagnóstico de saúde, preservando a mensagem sobre a experiência de treino.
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
- Inserir a formação acadêmica concluída e os dados confirmados do CREF quando Victor concluir o curso, defender o TCC e obtiver o registro.
- Confirmar autorização para publicação dos três depoimentos anônimos.
- Confirmação de detalhes operacionais que se queira acrescentar.

A página ainda precisa de revisão final das informações profissionais e operacionais antes da publicação.

