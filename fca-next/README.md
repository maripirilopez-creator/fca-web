# Federación Cubana de Ajedrez — Sitio Web Oficial

Sitio web oficial de la Federación Cubana de Ajedrez, migrado a **Next.js 15** con App Router, TypeScript, Tailwind CSS y shadcn/ui.

## Stack tecnológico

| Capa | Tecnología |
|---|---|
| Framework | Next.js 15 (App Router) |
| Lenguaje | TypeScript 5 |
| Estilos | Tailwind CSS 3 |
| Componentes UI | shadcn/ui + Radix UI |
| Animaciones | GSAP 3 + ScrollTrigger |
| Iconos | Lucide React |
| Fuentes | Cormorant Garamond · DM Sans · DM Mono |

## Estructura del proyecto

```
src/
├── app/
│   ├── layout.tsx       # Root layout con metadatos SEO y fuentes
│   ├── page.tsx         # Página principal (ensambla todas las secciones)
│   └── globals.css      # Estilos globales + variables CSS FCA
├── sections/            # Secciones de la página (todas 'use client')
│   ├── Hero.tsx
│   ├── StatsStrip.tsx
│   ├── Noticias.tsx
│   ├── ProximosTorneos.tsx
│   ├── RankingNacional.tsx
│   ├── CapablancaLegacy.tsx
│   ├── Directorio.tsx
│   ├── EnVivo.tsx
│   ├── Historia.tsx
│   ├── EscuelaCubana.tsx
│   └── Footer.tsx
├── components/
│   ├── fca/
│   │   └── Navbar.tsx   # Navegación principal
│   └── ui/              # Componentes shadcn/ui (50+)
├── data/                # Datos mock tipados
│   ├── players.ts       # Jugadores, ranking, directorio
│   ├── news.ts          # Noticias
│   └── tournaments.ts   # Torneos
├── lib/
│   └── utils.ts         # cn() helper
└── hooks/
    └── use-mobile.tsx   # Hook breakpoint mobile
public/                  # Imágenes estáticas
```

## Desarrollo local

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev
# → http://localhost:3000

# Build de producción
npm run build

# Servidor de producción local
npm start
```

## Despliegue

### Vercel (recomendado — 1 clic)

1. Subir este repositorio a GitHub / GitLab / Bitbucket
2. Ir a [vercel.com](https://vercel.com) → **New Project**
3. Importar el repositorio → Vercel detecta Next.js automáticamente
4. Click **Deploy** — listo en ~2 minutos

Variables de entorno requeridas: ninguna para el sitio estático.  
Para funcionalidades futuras (WebSockets, base de datos): ver sección de expansión abajo.

### Railway

```bash
# Instalar Railway CLI
npm install -g @railway/cli

# Login y deploy
railway login
railway init
railway up
```

### Docker (autoalojado)

```dockerfile
FROM node:20-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM node:20-alpine AS builder
WORKDIR /app
COPY . .
COPY --from=deps /app/node_modules ./node_modules
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/package.json ./package.json
COPY --from=deps /app/node_modules ./node_modules
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
docker build -t fca-web .
docker run -p 3000:3000 fca-web
```

## Expansión futura

### Base de datos real (PostgreSQL + Prisma)

```bash
npm install prisma @prisma/client
npx prisma init
```

Conectar con el sistema SNIA (Sistema Nacional de Identidad Ajedrecística) para datos reales de jugadores, torneos y ratings.

### Tiempo real (WebSockets)

Para la sección "En Vivo":
```bash
npm install socket.io-client
```
Reemplazar los datos mock de `EnVivo.tsx` con conexión WebSocket al servidor de torneos.

### Internacionalización

```bash
npm install next-intl
```

Soporte para ES (español) y EN (inglés) con `next-intl`.

## Metadatos SEO

El `layout.tsx` incluye metadatos completos:
- Title y description optimizados
- Open Graph para redes sociales
- Keywords para buscadores
- `lang="es"` en el HTML

Para añadir metadatos por página, usar `generateMetadata` en cada `page.tsx`.

---

© 2025 Federación Cubana de Ajedrez · INDER · Afiliado a FIDE
