# Beautique Estética & Hair, prévia conceitual

Prévia de site feita por Lia Lima para a Beautique Estética & Hair, Itapeva/SP.
Ainda não é o site oficial. Nada foi enviado para a cliente, nada foi hospedado.

## Como rodar

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run build
npm run start
```

Rotas: `/`, `/servicos`, `/dia-da-noiva`, `/sobre`, `/contato`.
Todas estáticas, build funciona sem fotos reais: a arte da peônia é SVG/CSS
ilustrativo, para trocar pelas fotos oficiais depois (`public/images/`).

## Direção visual (proposta, cores da marca a confirmar)

- Marfim quente `#FAF6F1`, fundo principal
- Peônia rosé `#D9A7B0` / `#C98A9A`, hero e destaques
- Vinho profundo `#4A2436`, texto, contraste e footer
- Dourado champanhe `#C6A15B`, filetes finos e detalhes
- Títulos em Cormorant Garamond, texto em Manrope
- Peônia que abre no scroll, inspirada na referência BLOOM que a Li guardou
  (Ascenta Studio, peônia rosa abrindo e revelando o produto). Inspiração
  apenas, sem copiar a marca de ninguém.
- No mobile, sem marca d'água gigante nem ornamento pesado. Desktop completo.

## Conferido em 2026-12-12

Fonte principal: perfil oficial no Instagram, consultado direto.

- Nome: Beautique Estética & Hair
- Instagram atual: `@beautique.esteticaehair`
  (https://www.instagram.com/beautique.esteticaehair/)
- Bio oficial: "A sua melhor experiência estética", estética corporal e
  facial, salão de beleza, Dia da Noiva & Spa
- Endereço na bio: R. Érico Pimentel Dias, 187 (1º andar), Itapeva
- Telefone (15) 99777-1757 é WhatsApp: o link "Contato" da bio aponta
  para `https://wa.me/5515997771757`. Também há link de grupo de WhatsApp.
- Nenhum site próprio encontrado: o campo de site do perfil é o grupo
  de WhatsApp.
- Posts públicos mostram espaço claro com dourado, espelhos em arco e
  mural floral, e artes em rosa suave com dourado. Combina com a paleta
  proposta, mas a cor oficial da marca continua a confirmar.

Atenção: o handle antigo `@danielesilva.beautycenter`, que estava na
análise anterior, não retornou perfil na consulta de 2026-12-12. Tudo
indica que o perfil foi renomeado para `@beautique.esteticaehair`.
Confirmar com a Li antes de abordar, para não chamar no perfil errado.

## Não confirmado, não inventado no site

- Horário de funcionamento. Uma listagem pública de local mostra
  8h às 21h todos os dias, mas não veio do perfil oficial, então o site
  diz "horário a confirmar".
- Cores oficiais da marca além da logo. A logo oficial foi enviada pela
  Li em 2026-12-12 e está no header, no footer e no favicon
  (`public/images/logo.png`, embutida em `lib/logo.js` para o push de
  texto; fundo preto removido, sem redesenhar a arte).
- Lista completa de procedimentos, duração e preços. O site só usa as
  três categorias confirmadas na bio mais Dia da Noiva & Spa.
- Pacotes do Dia da Noiva e o que está incluído.
- História, equipe, avaliações e depoimentos. A página Sobre deixa o
  espaço reservado para a história oficial, sem inventar nada.
- Bairro e CEP. Uma publicação antiga cita Jardim Ophelia para o mesmo
  endereço, mas não foi confirmado no perfil atual, então ficou fora.

## Próximos passos sugeridos

1. Li aprova os prints desktop e mobile, e diz o que mudar em estilo,
   cor e tipografia.
2. Criar o repo no GitHub, sugestão: `LiaLima17/beautique-estetica-hair`.
   Antes do push, liberar o acesso de escrita do app do GitHub a esse
   repo. Push só de arquivos de texto, fotos oficiais depois pela
   interface web, em `public/images/`.
3. Importar o repo manualmente na Vercel (criação de projeto pelo
   conector costuma dar 403), conferir o deploy e o link no ar.
4. Só então mandar a abordagem, com o link da prévia.

## Texto de abordagem pronto para copiar

Não enviar sem o ok da Li. Tom natural de WhatsApp, sem travessão.

> oi, tudo bem? eu sou a Lia, sou desenvolvedora aqui de Itapeva e fiz uma
> prévia de site pra Beautique, sem compromisso nenhum. dá uma olhadinha
> com calma, abre pelo PC se der, que no celular também funciona: [link]
> é só uma prévia, dá pra mudar tudo, estilo, cor, tipografia e o que mais
> vocês quiserem. as imagens por enquanto são ilustrativas, depois a gente
> troca pelas fotos oficiais de vocês. me fala o que acharam?

Se perguntarem o preço, resposta padrão da Li: site completo com vitrine
e WhatsApp por R$ 2.500, 50% para começar e 50% na entrega, manutenção
mensal à parte. Esse valor não aparece no site.
