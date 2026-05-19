# Produce First · ERP (Demo navegable)

Demo del ERP custom AI-first para **Produce First**, comercializadora de vegetales asiáticos en Guanajuato que exporta a USA y Canadá.

> Demo final para enviarse a consultores externos. Stack moderno + chat AI funcional con Claude.

---

## Stack

- **Next.js 16** (App Router, Route Handlers para `/api/chat`)
- **TypeScript** estricto
- **Tailwind CSS v4** (config CSS-first vía `@theme`)
- **lucide-react** · iconos
- **@anthropic-ai/sdk** · chat global con streaming + prompt caching
- **react-markdown** · render de respuestas con formato
- Deploy target: **Vercel** (SSR)

---

## Estado del proyecto

| Fase | Estado | Alcance |
|------|--------|---------|
| **Fase 1** | ✅ | Setup, design system, layout, Dashboard CFO, 19 placeholders |
| **Fase 2A** | ✅ | 10 pantallas funcionales (flujo, pagos, programas, NDVI, etc.) |
| **Fase 2B** | ✅ | 9 pantallas restantes (portales + analytics) |
| **Fase 3** | ✅ | Chat global con Claude API + deploy a Vercel |

20 / 20 rutas funcionales.

---

## Correr en local

### 1. Prerrequisitos

- Node.js 20+ (recomendado vía nvm: `nvm install --lts`)
- npm 10+

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar tu API key de Anthropic

El chat global usa Claude · necesitas una API key de Anthropic.

1. Genera tu key en https://console.anthropic.com/settings/keys
2. Copia el archivo de ejemplo:
   ```bash
   cp .env.local.example .env.local
   ```
3. Abre `.env.local` y reemplaza el valor:
   ```bash
   ANTHROPIC_API_KEY=sk-ant-api03-tu-clave-real
   ```

> `.env.local` está en `.gitignore` · NO se commitea.

Si arrancas sin API key, las 20 pantallas funcionan, pero el botón verde del chat mostrará un mensaje informativo de configuración pendiente.

### 4. Levantar dev server

```bash
npm run dev
```

Abre http://localhost:3000 — la raíz redirige a `/dashboard`.

---

## Generar build de producción

```bash
npm run build
npm run start
```

---

## Deploy a Vercel

### Opción A · Vercel Dashboard (recomendado)

1. **Asegura que tu código está en GitHub.** Si aún no:
   ```bash
   git init
   git add .
   git commit -m "MVP demo · 20 pantallas + chat AI"
   git branch -M main
   git remote add origin https://github.com/jfnegrete-spec/pf-erp-demo.git
   git push -u origin main
   ```

2. Ve a https://vercel.com/new

3. Click **Import** en el repo `pf-erp-demo`. Vercel detecta Next.js automáticamente · todos los defaults son correctos.

4. **Antes de "Deploy"**, expande **Environment Variables** y agrega:

   | Name | Value |
   |---|---|
   | `ANTHROPIC_API_KEY` | (tu clave Anthropic) |

5. Click **Deploy**. Espera 2-3 min al build.

6. Vercel te entrega un link tipo `https://pf-erp-demo-xxxx.vercel.app`.

### Opción B · Dominio limpio (opcional)

Después del deploy:

1. En el proyecto, ve a **Settings → Domains**
2. Agrega `pf-erp-demo.vercel.app` si está disponible

---

## Estructura del proyecto

```
src/
├── app/
│   ├── api/chat/route.ts         ← Streaming endpoint para el chat
│   ├── dashboard/page.tsx        ← Dashboard CFO
│   ├── flujo-caja/page.tsx       ← Proyección 12 semanas
│   ├── pagos-viernes/page.tsx    ← Priorización AI P1/P2/P3
│   ├── programa-clientes/        ← Planeación ventas 26-27
│   ├── programa-productores/
│   │   ├── page.tsx              ← AI genera 12 programas
│   │   └── jav/page.tsx          ← Programa individual JAV
│   ├── programa-semillas/        ← Calendario inverso OCs
│   ├── plan-material/            ← 3 olas material empaque
│   ├── ai-programas/             ← Catálogos AI
│   ├── planificador/             ← Planificador AI v3
│   ├── ndvi-clima/               ← NDVI + clima
│   ├── portal-cliente/           ← Customer Portal (EN)
│   ├── portal-productor/         ← Portal Productor JAV
│   ├── app-agronomo/             ← App agrónomo móvil
│   ├── market-intel/             ← FOB McAllen
│   ├── analytics/                ← Dashboard Maestro CFO
│   ├── comparador-vivo/          ← Cliente vs cliente
│   ├── comparador-breakeven/     ← Breakeven productor
│   ├── prospectador/             ← Chatbot 24/7
│   ├── calculadora-pl/           ← P&L por lote
│   ├── layout.tsx                ← Header + Sidebar + FloatingChat
│   ├── globals.css               ← Design system (Tailwind v4 @theme)
│   └── page.tsx                  ← Redirect → /dashboard
├── components/
│   ├── Header.tsx
│   ├── Sidebar.tsx               ← 5 secciones · 20 rutas
│   ├── FloatingChat.tsx          ← Drawer con streaming + markdown
│   ├── PageHeader.tsx
│   ├── KpiCard.tsx               ← 5 variantes
│   ├── Callout.tsx               ← 4 variantes
│   ├── DataPanel.tsx
│   ├── DataTable.tsx             ← + Badge
│   └── Placeholder.tsx
└── lib/
    └── data.ts                   ← Catálogos reales temporada 25-26
```

---

## Chat global · cómo funciona

- **Botón verde flotante** (esquina inferior derecha) abre un drawer lateral.
- El drawer envía el `pathname` actual a la API · Claude tiene contexto de en qué pantalla está el CFO.
- **Streaming** vía `ReadableStream` · las respuestas aparecen token por token.
- **Prompt caching** habilitado en el system prompt (lecturas ~10× más baratas tras la primera consulta).
- Datos reales del negocio (clientes, productores, productos, KPIs YTD) baked en el system prompt.
- Errores tipados: clave inválida, rate limit, error de red — todos con mensaje legible.

**Modelo:** `claude-sonnet-4-5` (rápido y económico para chat conversacional).

---

## Sistema de diseño

Tokens en `src/app/globals.css` bajo el bloque `@theme`. Colores corporativos:

- `--color-primary` `#2E5E3E` (verde Produce First)
- `--color-accent` `#8B7355` (terroso productores)
- Estados: success / warning / danger / info
- Actores: ai · human · client · producer · automation

---

## Troubleshooting

**El chat dice "ANTHROPIC_API_KEY no está configurada"**
→ Confirma que existe `.env.local` con tu key. Reinicia `npm run dev` para que cargue la variable.

**Build falla en Vercel**
→ Confirma que agregaste `ANTHROPIC_API_KEY` en Environment Variables ANTES de hacer Deploy.

**El chat tarda en responder la primera vez**
→ Normal · primer request escribe el cache. Los siguientes son sub-segundo.

**ESC no cierra el chat**
→ Solo cierra si no hay una generación en progreso. Cancela primero.

---

## Licencia

Demo privada · Produce First · 2026.
