# EDB 10 anos — Experiência digital para convidados

Página única, só front-end, para os artistas convidados da gravação do audiovisual de 10 anos do
Encontro de Batuqueiros (12/12/2026). Feita com React, Vite, TypeScript e GSAP com ScrollTrigger.
A rolagem é a nativa do navegador, sem Lenis, para funcionar melhor no Safari do iPhone e no navegador interno do WhatsApp.

## Rodar e publicar

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # gera /dist (hospedagem estática)
```

**Vercel:** importe a pasta. A Vercel detecta o Vite sozinha (build `npm run build`, saída `dist`).
A URL absoluta usada na prévia do WhatsApp (`og:image`) vem de `VERCEL_PROJECT_PRODUCTION_URL`.
Se usar domínio próprio ou outro host, defina a variável de ambiente `SITE_URL=https://seu-dominio`.

## Estrutura

```
src/
  sections/
    Opening.tsx        abertura: envelope fixado na tela, abertura controlada pela rolagem
    Intro.tsx          abertura tipográfica (sobre a carta já ampliada)
    Letter.tsx         carta de agradecimento (texto oficial integral)
    WardrobeIntro.tsx  transição "Nossa identidade também veste histórias."
    Palette.tsx        paleta interativa (peça + fundo + nome + descrição)
    Lookbook.tsx       referências de combinação (galeria com gesto) + salvar paleta
    Closing.tsx        encerramento com a fotografia do grupo
  components/
    Envelope.tsx       envelope em camadas (fundo, carta, bolso, aba, selo de cera)
    Garment.tsx        camiseta: cor só no tecido; sombras, dobras e costuras preservadas
    Trousers.tsx       calça usada nas combinações
    Brand.tsx          lockup oficial, selo e assinatura (como máscaras coloríveis)
    SavePalette.tsx    gera a imagem PNG da paleta (compartilhar / salvar / baixar)
  lib/
    palette.ts         cores, descrições e combinações (edite aqui)
    savePalette.ts     desenho da imagem 1080×1920 da paleta
    gsap.ts            configuração do GSAP/ScrollTrigger
assets-src/            arquivos originais enviados
scripts/prepare-assets.mjs  gera /public/media (otimizados, favicon, OG). Rode: npm run assets
```

## Arquivos temporários ou que faltam (substitua quando tiver)

| Item | Situação | Como trocar |
|---|---|---|
| **Fotografia oficial do grupo** | Temporária: recorte da arte do cartaz (inclui o "10 ANOS" atrás do grupo) | Substitua `public/media/foto-grupo.webp` e `foto-grupo-640.webp` (mesmos nomes) e ajuste `PHOTO_RATIO` em `Closing.tsx`. Rode `npm run assets` para refazer a imagem de prévia, se quiser |
| **Moodboard dos convidados** | Não enviado. Usei os códigos de cor do briefing | Ajuste os hex em `src/lib/palette.ts` |
| **Arquivos de fonte oficiais** | Não enviados. Usei Anton (títulos, condensada como no cartaz) e Montserrat (textos), servidas localmente | Coloque os arquivos e troque `--display` / `--sans` em `src/styles.css` |
| **Fotos de referência de figurino** | Não enviadas. As combinações usam as mesmas peças ilustradas | Pode trocar `look-figure` em `Lookbook.tsx` por `<img>` |
| **Foto real da peça (opcional)** | A camiseta é ilustrada em SVG, em camadas | Para usar foto: um PNG de sombras em tons de cinza sobre uma máscara do tecido, com `mix-blend-mode: multiply` |

Arquivos oficiais usados: selo "Claro que dá pra fazer!", lockup "Aniversário 10 anos" e assinatura "edb 10 anos".

## Acessibilidade e movimento

- `prefers-reduced-motion`: sem tela fixada e sem animações longas. O envelope, a carta e os textos aparecem com fade simples, e todas as funções continuam disponíveis.
- Os seletores de cor formam um `radiogroup`: dá para usar as setas do teclado, e cada um tem rótulo com o nome e a descrição da cor.
- A galeria funciona com gesto, botões e setas do teclado.
