# Pão com Carne — site (Next.js 14 · React 18 · TypeScript · Tailwind CSS)

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # verificação de tipos
npm run build && npm start
```

## Estrutura

```
public/images/…            fotos reais (JPEG otimizado)
public/hero-img/            imagens em camadas usadas na composição do hero
src/app/                   layout (fontes, metadata), páginas e globals.css (sistema visual e motion)
src/lib/config.ts          LINKS OFICIAIS: iFood, WhatsApp, mapa, endereço, navegação
src/lib/images.ts          catálogo de fotos + texto alternativo
src/data/menu.ts           cardápio (preços/descrições) e nomes dos destaques
src/data/reviews.ts        avaliações reais (adicione novas aqui)
src/data/history.ts        linha do tempo da história
src/hooks/                 useInView (entrada uma única vez), useActiveSection (menu)
src/components/ui/         Button, Photo, Reveal, WordReveal
src/components/layout/     Header, Footer, WhatsAppFloat
src/components/sections/   Hero, History, Featured, Gallery, Menu, Reviews, Order, Location
src/components/hero/       composição do hero e animações sincronizadas à rolagem
```

## Para editar
- **Links de pedido/WhatsApp/mapa:** só em `src/lib/config.ts`.
- **Cardápio:** rota dedicada `/cardapio`; configure `NEXT_PUBLIC_MENU_URL` para apontar os links a outro endereço quando o domínio estiver publicado.
- **Preços e itens:** `src/data/menu.ts` (os destaques usam o preço/descrição do cardápio).
- **Novas avaliações:** acrescente objetos em `src/data/reviews.ts` (somente textos reais). Com 3 ou mais, o carrossel horizontal por rolagem ativa sozinho.
- **Trocar imagens do hero:** substitua as camadas correspondentes em `public/hero-img/`, mantendo os nomes usados em `HeroExperience.tsx`.

## Movimento e acessibilidade
- Entradas por `IntersectionObserver` (uma vez), palavra por palavra com transições CSS, máscara nas fotos.
- Revelações por rolagem e animações decorativas respeitam `prefers-reduced-motion`.
- O hero monta as camadas de fundo, mesa, prato, burger, iluminação e selo conforme a rolagem; com "reduzir movimento", a composição permanece estática.
- Carrossel de avaliações: `sticky` + `translate3d`; em telas < 760 px vira fita com gesto horizontal.

## Publicação do cardápio
- O cardápio é uma página independente dentro da aplicação, em `/cardapio`, com conteúdo centralizado em `src/data/menu.ts`.
- `NEXT_PUBLIC_MENU_URL` permite apontar os links para um domínio/subdomínio quando estiver configurado. DNS e associação do domínio dependem do provedor de hospedagem.
- Configure `NEXT_PUBLIC_SITE_URL` com a URL pública do site para habilitar a base dos metadados e as imagens de compartilhamento social.

## A conferir antes de publicar
- Associação foto ↔ lanche foi feita pela aparência (ver `src/data/menu.ts`, campo `photo`).
- Preços e itens vieram dos cardápios enviados; confirme com a loja.
- Os links (iFood, WhatsApp, mapa) devem ser testados no celular.
