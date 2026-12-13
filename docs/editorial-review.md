# Revisão do portfólio

## Conteúdo e navegação

- Os textos da revisão estão em `src/content/editorial.js`, em PT, EN e ES. As fontes são as descrições de projetos e experiências que já existiam no projeto.
- Os cinco projetos têm uma apresentação por desafio, escolhas de implementação e prática explorada. Os dois destaques expõem essa leitura; os demais permitem expandi-la, preservando o contexto e as contribuições originais.
- Não foram criados resultados, métricas, clientes, funcionalidades, períodos ou links de demonstração.
- O portfólio tem um índice com links diretos para cada projeto. O SIAGI tem ligação com a experiência correspondente, e a experiência na Direito Ágil aponta de volta para o projeto.
- O SIAGI tem apresentação textual do contexto e dos módulos presentes nas fontes. A peça do ElaProtegida não ocupa o lugar de uma captura do SIAGI: está recolhida como material institucional relacionado e identificada na legenda.
- A página inicial inclui uma chamada curta para a atuação profissional no SIAGI e mantém os projetos Vistoria Software e APAE.
- A Educação mostra conhecimentos principais, exemplos de aplicação e detalhes expansíveis dos cursos e das tecnologias. Todo o conteúdo original dos cursos continua disponível.
- As Experiências agrupam atuação profissional e projetos colaborativos. Cada registro destaca uma contribuição já documentada. O período da G3 continua explicitamente não informado.
- O Sobre apresenta a trajetória pessoal, a forma de trabalhar e os interesses, com menos repetição da apresentação profissional.

## Apresentação

- Paleta e composição da hero preservadas. A versão refinada do retrato tem registro e prompt em `hero-portrait.md`.
- Textos pequenos passaram a ter pelo menos 12 px nas declarações de tamanho; descrições e textos de leitura usam 15–16 px, com títulos moderados.
- Links e controles têm áreas de interação maiores. As apresentações de projetos viram uma coluna no tablet/celular, e as narrativas se reorganizam para leitura vertical.
- A hierarquia de títulos distingue grupos de experiências (h2) dos cargos (h3).
- Seletores sem uso da hero antiga foram removidos. A navegação, os metadados por página, os idiomas e as preferências de movimento reduzido continuam preservados.

## Verificação

Build, ESLint e suíte de integração em DOM simulado, incluindo os novos links entre páginas, foco nos destinos, conteúdo dos cursos, narrativas dos projetos e identificação do material institucional.

Limite: o inventário atual informa que o host de acesso ao navegador está indisponível. A inspeção visual em um navegador real e em diferentes larguras não foi possível; as verificações de DOM e a revisão de CSS não substituem essa inspeção.

As pendências de dados continuam no README: captura real do SIAGI, datas da G3, confirmação do e-mail e categoria do Vistoria Software.
