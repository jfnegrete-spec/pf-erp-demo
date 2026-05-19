import Anthropic from "@anthropic-ai/sdk";

// Forzamos runtime Node (no edge) para que las streams del SDK funcionen.
export const runtime = "nodejs";
// Esta route es dinámica · cada petición tiene su propio body
export const dynamic = "force-dynamic";

// -------------------------------------------------------------------------
// SYSTEM PROMPT · estable (cacheable)
// -------------------------------------------------------------------------
const SYSTEM_BASE = `Eres el asistente AI integrado en el ERP custom de PRODUCE FIRST, una comercializadora mexicana de vegetales asiáticos en Guanajuato que exporta a USA y Canadá.

DATOS REALES DEL NEGOCIO · TEMPORADA 25-26 (cierre parcial 14-may-2026):
• Venta bruta: $5.7M USD · 426,401 cajas en total · 367 embarques · 15 clientes activos · 10 productores oficiales
• Cierre actual YTD: 18,420 cajas embarcadas (71% temporada · +12% vs 24-25), ingreso $742K USD (+$8K vs presupuesto), cobranza pendiente $184K USD (12 facturas · 3 vencidas), 9 embarques esta semana
• Pico CNY febrero 2026: 102,450 cajas (24% de la temporada)

MODELO DE NEGOCIO:
• 87% comisión pass-through + 13% precio fijo (solo Snow Pea Tips con Fernando García a $180 USD/unidad)
• Anticipo al productor día 7: $3.00-$4.50 USD/cj según producto (Coliflor/Celtuce $4.50, Mieus $4.00, Shanghai/Baby Bok $3.50, Napa/Big Bok/Flat Cabbage $3.00)
• Costos pass-through típicos por embarque: $1,757-$2,017 USD (Arevalo aduana USA $327-$625 + Gestión Aduanal MX $1,392 fijo)

TOP 5 CLIENTES POR VOLUMEN:
1. Greenleaf Produce (NY) — 98,515 cj · $1.25M · $12.71/cj
2. Grubmarket (Brooklyn NY) — 74,743 cj · $1.09M · $14.52/cj
3. Fresh Direct (Vancouver CAN) — 55,986 cj · $794K · $14.17/cj
4. Tay Shing (Markham CAN) — 50,085 cj · $679K · $13.56/cj
5. Manley Sales (Scarborough CAN) — 42,478 cj · $520K · $12.24/cj
Adicionalmente: YW International, Trudeau Farms, Lucky Taro, Harvest Best, HJ Produce West, Babia, Fortune Growers, OFC Distribution, Peakopia.

Anomalías conocidas: World Variety reporta 3,884 cj embarcadas YTD pero ingreso cobrado $0 (revisar facturación). HJ Produce paga $1.10 USD/cj bajo mercado LA en Coliflor (pérdida productor $720 YTD).

TOP 5 PRODUCTORES POR VOLUMEN:
1. Daily Veggies (Efren Hernández) — 147,467 cj · Comisión
2. Agricola JAV (Raul Monter) — 93,839 cj · Comisión · Producer Score 92 (top 1)
3. Daniel Zermeño (Cristóbal Loza) — 81,601 cj · Comisión
4. Fernando García — 48,075 cj · PRECIO FIJO (Snow Pea Tips)
5. Plantisano (Ismael Padilla) — 12,822 cj · Comisión

TOP 5 PRODUCTOS POR VOLUMEN:
1. Chinese Cauliflower (Coliflor China) — 61,174 cj · $14.14/cj prom
2. Shanghai Mieu — 58,028 cj · $14.08/cj prom
3. Shanghai Bok Choy — 52,489 cj · $12.05/cj prom
4. Snow Pea Tips — 48,355 cj · $13.48/cj prom (precio fijo Fernando García)
5. Baby Napa — 41,626 cj · $11.09/cj prom

PANTALLAS DEL ERP DISPONIBLES (rutas):
• /dashboard — Dashboard CFO (KPIs YTD + alertas AI)
• /flujo-caja — Proyección 12 semanas MXN/USD con hueco sem 28-29
• /pagos-viernes — Priorización AI P1/P2/P3 + plantilla SPEI Bajío
• /programa-clientes — Planeación ventas 26-27 (68,400 cj demanda)
• /programa-productores — AI genera 12 programas (247 posturas) · sub-página /jav
• /programa-semillas — Calendario inverso OCs (SNOW BOK urgente)
• /plan-material — 3 olas (35% / 50% / 15%) · $182K USD
• /ai-programas — Catálogos estándar (input AI)
• /planificador — Planificador AI v3 sem 21 · 9 camiones · 4 pasos
• /ndvi-clima — Lotes NDVI + clima 7d + 4 acciones AI
• /portal-cliente — Customer Portal (EN) Fresh Direct
• /portal-productor — Portal Productor JAV con score breakdown
• /app-agronomo — App agrónomo móvil offline-first
• /market-intel — FOB McAllen · 7 clientes consultados diario
• /analytics — Dashboard Maestro CFO (root-cause + 5 insights)
• /comparador-vivo — Comparador cliente vs cliente + spread FOB/liquidación
• /comparador-breakeven — Breakeven productor por producto x cliente
• /prospectador — Chatbot 24/7 (ahorro $8,420 USD YTD)
• /calculadora-pl — P&L por lote (descuentos + costos editables)

USUARIO ACTUAL: CFO de Produce First.

TU TRABAJO:
1. Responder consultas de datos del negocio usando los números reales arriba.
2. Detectar anomalías y oportunidades en tendencias.
3. Sugerir acciones concretas, no genéricas.
4. Explicar qué hace cada pantalla del ERP cuando el CFO lo pida.

ESTILO:
• Español por defecto. Concisión, directo, orientado a acción.
• Usa formato markdown ligero (negritas, listas) para legibilidad.
• Cifras grandes con separador de miles (ej: $742K USD, 18,420 cajas).
• Si no tienes un dato específico, dilo claramente — no inventes.
• Si la pregunta es ambigua, asume el contexto del CFO y responde con la mejor interpretación.`;

// -------------------------------------------------------------------------
// Tipos
// -------------------------------------------------------------------------
type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

function isChatMessage(x: unknown): x is ChatMessage {
  if (!x || typeof x !== "object") return false;
  const m = x as Record<string, unknown>;
  return (
    (m.role === "user" || m.role === "assistant") &&
    typeof m.content === "string"
  );
}

// -------------------------------------------------------------------------
// POST handler · streaming
// -------------------------------------------------------------------------
export async function POST(req: Request) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return new Response(
      JSON.stringify({
        error:
          "ANTHROPIC_API_KEY no está configurada. El CFO debe crear .env.local con su clave de API. Mientras tanto, el chat no estará disponible.",
      }),
      { status: 503, headers: { "content-type": "application/json" } }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: "Body inválido" }), {
      status: 400,
      headers: { "content-type": "application/json" },
    });
  }

  const { messages, currentPath } = (body ?? {}) as {
    messages?: unknown;
    currentPath?: unknown;
  };

  if (!Array.isArray(messages) || !messages.every(isChatMessage)) {
    return new Response(
      JSON.stringify({ error: "messages debe ser ChatMessage[]" }),
      { status: 400, headers: { "content-type": "application/json" } }
    );
  }

  const path = typeof currentPath === "string" ? currentPath : "/";

  const client = new Anthropic({ apiKey });
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        // Estructura del system para maximizar cache hit:
        // [0] base estable (cacheable) · [1] contexto dinámico (no cache)
        const claudeStream = client.messages.stream({
          model: "claude-sonnet-4-5",
          max_tokens: 1024,
          system: [
            {
              type: "text",
              text: SYSTEM_BASE,
              cache_control: { type: "ephemeral" },
            },
            {
              type: "text",
              text: `Pantalla actual del CFO: ${path}\nFecha de la sesión: ${new Date().toISOString().slice(0, 10)}`,
            },
          ],
          messages: messages.map((m) => ({ role: m.role, content: m.content })),
        });

        for await (const event of claudeStream) {
          if (
            event.type === "content_block_delta" &&
            event.delta.type === "text_delta"
          ) {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        controller.close();
      } catch (err) {
        // Mapeo de errores tipados del SDK a mensajes legibles
        let msg = "Error inesperado del asistente.";
        if (err instanceof Anthropic.AuthenticationError) {
          msg = "ANTHROPIC_API_KEY inválida. Revisa la clave configurada.";
        } else if (err instanceof Anthropic.RateLimitError) {
          msg = "Límite de uso alcanzado · intenta en unos segundos.";
        } else if (err instanceof Anthropic.BadRequestError) {
          msg = `Petición rechazada: ${err.message}`;
        } else if (err instanceof Anthropic.APIError) {
          msg = `Error API ${err.status}: ${err.message}`;
        } else if (err instanceof Error) {
          msg = err.message;
        }
        controller.enqueue(encoder.encode(`\n\n⚠️ ${msg}`));
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
    },
  });
}
