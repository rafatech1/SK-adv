# Samia Karininy Advocacia — Site Institucional

Site premium de advocacia focado em conversão, construído com:

- **Next.js 15** (App Router, Turbopack) + **React 19** + **TypeScript**
- **Tailwind CSS v4** + **Framer Motion** + **Lucide Icons**
- SEO completo (Open Graph, Twitter Cards, JSON-LD LegalService)
- 100% estático, vídeo hero em WebM (844 KB) com fallback MP4 e poster

## Rodar localmente

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de produção
```

## Dados a personalizar antes de publicar

Quase tudo está centralizado em **`lib/site.ts`**:

- Telefone / número do WhatsApp (`phoneRaw`, formato 55DDDNÚMERO)
- E-mail, endereço e embed do Google Maps
- Número da OAB (também em `components/About.tsx` via `site.oab`)
- Links de Instagram / LinkedIn

Além disso:

- **`app/layout.tsx`**: domínio real em `siteUrl`, dados do JSON-LD
- Textos de biografia, depoimentos e casos são ilustrativos — revisar com a advogada
- Depoimentos e exemplos de atuação devem refletir casos reais (com sigilo preservado)

## Estrutura

- `app/page.tsx` — landing page (Hero, Confiança, Sobre, Áreas, Diferenciais, Depoimentos, Atuações, FAQ, Contato)
- `app/privacidade` e `app/termos` — páginas legais (LGPD / Provimento 205/2021 OAB)
- `components/` — seções da página
- `public/hero-office.{webm,mp4}` + `hero-poster.jpg` — vídeo do hero
