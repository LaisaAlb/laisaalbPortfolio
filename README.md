# Portfólio — Laísa Albuquerque

Site pessoal em React 19 e Vite, com páginas independentes para projetos, formação, experiências e apresentação pessoal. A identidade usa preto `#141414`, verde-limão `#C7F36B`, branco suave `#F6F3EE` e cinza `#8A8A8A`, com Space Grotesk e DM Sans hospedadas no próprio projeto.

## Desenvolvimento

```sh
npm install
npm run dev
```

Use Node.js 24.15 ou superior da série 24 (ambiente verificado: 24.16). No PowerShell com bloqueio de scripts, use `npm.cmd` em lugar de `npm`.

```sh
npm run lint
npm run build
npm test
npm run preview
```

O teste usa os arquivos em `dist`; execute o build antes dele. O jsdom é uma dependência exclusivamente de desenvolvimento. O aviso do Framer Motion sobre movimento reduzido é esperado no teste, que simula essa preferência.

## Páginas e publicação

| Página | URL |
| --- | --- |
| Início | `/` |
| Portfólio | `/portfolio` |
| Educação | `/educacao` |
| Experiências | `/experiencias` |
| Sobre mim | `/sobre` |

O React Router mantém a navegação entre páginas, o estado ativo do menu e os links para projetos específicos. URLs desconhecidas mostram uma página 404 com retorno ao início.

O build gera `dist/index.html`, entradas `dist/<pagina>/index.html` e `dist/<pagina>.html`, cada uma com título e descrição próprios. `vercel.json` configura as URLs sem extensão na hospedagem já indicada pelo projeto. Publique o diretório `dist` completo. Para outro servidor, configure URLs sem extensão para as entradas HTML correspondentes ou um fallback de SPA. As rotas com barra final também são aceitas.

Nenhuma publicação é executada pelos comandos de desenvolvimento, build ou teste.

## Organização atual

- `src/routes/routes.tsx`: as cinco páginas e a rota 404.
- `src/layout/MainLayout.tsx`: cabeçalho e rodapé compartilhados.
- `src/App.jsx`: transição de entrada, atualização de metadados, rolagem e foco nas trocas de página.
- `src/pages/{Inicio,Portfolio,Educacao,Experiencias,Sobre}.jsx`: páginas atuais.
- `src/components/{SiteHeader,SiteFooter,Editorial,Project}.jsx`: navegação, apresentação e componentes compartilhados.
- `src/content/site.js`: textos editoriais PT/EN/ES, contato, metadados e imagens.
- `src/content/editorial.js`: revisão dos textos e apresentações dos projetos a partir dos dados existentes, em PT/EN/ES, com contexto, escolhas de implementação e prática explorada.
- `src/content/useContent.js`: combinação dos textos e dos dados existentes.
- `src/i18n/`: conteúdo original em português, inglês e espanhol, preservado e reutilizado.
- `src/service/`: dados existentes dos projetos e da trajetória.
- `src/site.css`: estilos e breakpoints atuais (1100, 850 e 600 px).
- `public/media/`: versões otimizadas das imagens reais; os originais permanecem em `src/assets/images`.
- `public/fonts/`: fontes locais e suas licenças SIL Open Font License.
- `public/brand/`: reconstrução vetorial do monograma LA fornecido como referência, nas versões verde e preta. O cabeçalho, o rodapé e o favicon adotam essa geometria. A assinatura do nome é uma composição tipográfica com a fonte local; não é o arquivo original da assinatura completa enviada no chat.
- `public/cv/`: currículos existentes nos três idiomas.
- `scripts/build-pages.mjs`: geração das entradas HTML de produção.
- `scripts/check-site.mjs`: verificação de navegação, menu, foco, idiomas, metadados, imagens, currículos e URLs diretas de produção.

Os antigos componentes de seções e estilos foram mantidos como referência do material original. Não são importados pela árvore atual de páginas. O tema atual é escuro e fixo; o antigo seletor de tema e a dependência de Tailwind via CDN não são carregados.

## Acessibilidade e movimento

O menu mobile usa um botão com estado expandido e painel identificado; fecha por navegação, Escape, perda de foco ou interação externa. Links e controles têm foco visível, há atalho para o conteúdo principal e o foco acompanha a navegação. Detalhes de projetos e experiências usam elementos nativos `details`/`summary`.

Framer Motion faz uma entrada curta da foto e revela grupos de conteúdo durante a rolagem. Não há cortes sobre o retrato, zoom automático, flutuação contínua ou deslocamento de toda a página. As interações indicam ações reais: links, projetos clicáveis, menu e abertura de detalhes. `prefers-reduced-motion` elimina as entradas e os deslocamentos. Imagens têm dimensões reservadas; as que estão abaixo da primeira dobra usam carregamento tardio.

A escala tipográfica atual limita títulos a 40 px no desktop e aproximadamente 31 px no celular, com títulos de seção entre 25 e 30 px. A hero usa fundo preto `#141414`, títulos em branco suave `#F6F3EE`, textos de apoio em cinza `#8A8A8A` e destaques em verde-limão `#C7F36B`, com o retrato central, design à esquerda e código à direita. O retrato une uma metade artística em verde e uma metade fotográfica, com transparência real. No celular, a imagem fica acima das duas colunas de texto. A página Sobre mantém o recorte fotográfico anterior. O registro do hackathon foi preservado nos arquivos, mas não é exibido nesta composição.

O recorte foi produzido pela ferramenta integrada de edição de imagens, a partir de `src/assets/images/laisaFoto1.png`, sem substituir o original. Consulte [o registro da edição e o prompt](docs/portrait-edit.md).

A arte da hero também usa a foto original como referência de identidade. Consulte [o registro e o prompt da hero](docs/hero-portrait.md).

Na hero, a entrada do retrato e dos textos é coordenada. Mouse e foco por teclado realçam a metade correspondente a design ou código; links e CTA têm retorno de interação. Em toque, o hover é desativado e o botão responde à pressão. Movimento reduzido preserva somente mudanças de cor e tonalidade. Os detalhes estão no registro da hero acima.

## Conteúdo a complementar

- Informar o período da experiência na **G3**. A página mostra “Período não informado”.
- Confirmar o e-mail: a seção antiga de contato usava **laisaa275@gmail.com**, e o rodapé usava **laisa275@gmail.com**. A versão atual centraliza o endereço da seção de contato.
- Fornecer uma captura específica do **SIAGI**. A apresentação principal agora explica o contexto real do produto. O material do **ElaProtegida** está recolhido como material institucional relacionado, com legenda explícita.
- Confirmar se **Vistoria Software** é pessoal, acadêmico ou profissional. A página o identifica apenas como aplicação full stack.
- O Agenda AI tinha um endereço de exemplo `github.com/seu-repo/agenda-ai`. Esse endereço não é exibido; foi preservado o link real existente `github.com/ErnandyLucena/devmobile`.
- Não há URLs de demonstração ou estudos de caso para acrescentar além dos links fornecidos no conteúdo original. As imagens adicionais de chamados, veículos e plataforma de usuários não têm conteúdo suficiente para criar novos projetos.

## Verificação e limite da revisão

Build de produção e ESLint aprovados. A suíte verifica as cinco páginas nos três idiomas, navegação, estados do menu, Escape, foco, preferências de idioma, links para projetos, metadados, imagens locais, PDFs e acesso direto/atualização das URLs de produção.

A composição responsiva foi revisada no código para desktop, tablet e celular. **A inspeção visual em navegador não pôde ser concluída**: o controle de computador encerrou a sessão por não conseguir identificar com segurança a URL atual do Opera. O DOM simulado não mede layout, enquadramento fotográfico ou execução visual das animações. Essa revisão visual permanece pendente.
