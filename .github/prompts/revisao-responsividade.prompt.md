---
mode: 'agent'
description: 'Revisar visualmente e por código a responsividade da landing page Victor Cesar, sem alterar arquivos.'
---

# Revisão responsiva da landing page

Faça uma verificação da versão atual da landing page em modo somente leitura. **Não edite arquivos, não faça commits e não publique alterações.**

## Como verificar

1. Inspecione o HTML, CSS e JavaScript atuais para entender os breakpoints e os comportamentos esperados.
2. Se houver navegador ou preview local disponível, confira a página renderizada nos viewports de **320, 390, 768, 980 e 1360 px**. Use pixels CSS e zoom de 100% quando possível.
3. Se não for possível abrir o preview, faça a revisão pelo código e deixe explícito que o resultado visual não foi confirmado no navegador. Não afirme que verificou algo que não conseguiu observar.
4. Confira o topo, os depoimentos, a FAQ, o CTA final, o footer e o menu aberto. Ao testar o menu, observe também seu estado ativo enquanto o CTA final está visível.

## Pontos para conferir

- **Navbar:** até 760 px, marca e botão de menu, com contato dentro do menu; de 761 a 980 px, menu compacto e CTA; acima de 980 px, links desktop e CTA. Verifique sobreposição, apertos e áreas de toque.
- **Hero:** o título “EVOLUÇÃO COM” deve ter uma quebra visual equilibrada, sem deixar “COM” como uma linha acidentalmente órfã. Confira o arranjo de texto e foto nos viewports de 768, 980 e 1360 px, além do tamanho de 320 px.
- **CTA final:** confira se “COM PROPÓSITO?” fica bem distribuído em 320 e 390 px e não encosta no header fixo durante a navegação por âncora.
- **Depoimentos:** uma coluna até 760 px; duas colunas entre 761 e 1359 px, com o terceiro cartão centralizado; três colunas a partir de 1360 px. Observe legibilidade, largura das linhas, alturas e equilíbrio do último cartão.
- **Menu aberto:** confirme que os links levam às seções certas, que o CTA para WhatsApp cabe no painel e que nenhuma seção aparece marcada como ativa quando o usuário está no CTA final ou no footer.
- **Contraste:** avalie os trechos cinza dos títulos em fundos claros e a seta de “Voltar ao topo” no footer. A seta deve ter destaque compatível com o texto.
- **Footer:** confira alinhamento da marca e do monograma, formas de contato, espaçamento, legibilidade e áreas de toque em mobile e desktop.
- **Celulares estreitos:** em 320 px, procure rolagem horizontal, texto cortado, quebras estranhas, botões estreitos e espaçamentos inconsistentes.
- **Acessibilidade visual:** verifique foco visível, navegação por teclado, alvos de toque e respeito a `prefers-reduced-motion`.

## Formato do relatório

Responda em português e organize o resultado assim:

1. **Status geral:** aprovado, aprovado com ressalvas ou precisa de ajustes.
2. **Por viewport:** uma linha para cada largura (320, 390, 768, 980 e 1360 px), com o que foi observado e problemas concretos.
3. **Menu, footer e acessibilidade:** achados de interação e leitura.
4. **Ajustes recomendados:** ordenados por impacto, citando o seletor ou arquivo relacionado quando possível.
5. **Limitações:** indique quais larguras ou interações não puderam ser verificadas visualmente.

Separe fatos observados de hipóteses. Se tudo estiver correto, diga que não encontrou problemas nesses pontos; não invente defeitos para preencher o relatório.
