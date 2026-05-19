"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageSquare, X, Send, Sparkles, Trash2 } from "lucide-react";
import ReactMarkdown from "react-markdown";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
  ts: number;
};

const SUGERENCIAS = [
  "¿Cuál es el principal riesgo de cobranza esta semana?",
  "Resume el hueco de liquidez de la semana 28-29.",
  "¿Por qué HJ Produce está en alerta?",
  "Explícame qué hace la pantalla actual.",
];

function fmtHora(ts: number) {
  const d = new Date(ts);
  return d.toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" });
}

export function FloatingChat() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Auto-scroll cuando llegan mensajes
  useEffect(() => {
    if (open) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open, loading]);

  // Focus al abrir
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  // ESC para cerrar
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !loading) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, loading]);

  async function send(textRaw?: string) {
    const text = (textRaw ?? input).trim();
    if (!text || loading) return;

    const userMsg: ChatMessage = { role: "user", content: text, ts: Date.now() };
    const assistantMsg: ChatMessage = {
      role: "assistant",
      content: "",
      ts: Date.now(),
    };
    const nextMessages = [...messages, userMsg];
    setMessages([...nextMessages, assistantMsg]);
    setInput("");
    setLoading(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          currentPath: pathname,
          messages: nextMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!res.ok || !res.body) {
        const errBody = (await res
          .json()
          .catch(() => ({ error: `Error HTTP ${res.status}` }))) as {
          error?: string;
        };
        appendToLast(`⚠️ ${errBody.error ?? "Error desconocido"}`, true);
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        appendToLast(chunk);
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        appendToLast("\n\n_⏹ Generación cancelada._", true);
      } else {
        const msg = err instanceof Error ? err.message : "Error de red";
        appendToLast(`\n\n⚠️ ${msg}`, true);
      }
    } finally {
      setLoading(false);
      abortRef.current = null;
    }
  }

  function appendToLast(chunk: string, replace = false) {
    setMessages((prev) => {
      if (prev.length === 0) return prev;
      const next = [...prev];
      const last = next[next.length - 1];
      if (last.role !== "assistant") return prev;
      next[next.length - 1] = {
        ...last,
        content: replace ? last.content + chunk : last.content + chunk,
      };
      return next;
    });
  }

  function cancel() {
    abortRef.current?.abort();
  }

  function clear() {
    if (loading) cancel();
    setMessages([]);
  }

  return (
    <>
      {/* Trigger flotante */}
      <button
        type="button"
        aria-label={open ? "Cerrar chat" : "Abrir chat"}
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white shadow-lg flex items-center justify-center transition-colors z-50"
      >
        {open ? <X size={22} /> : <MessageSquare size={22} />}
      </button>

      {/* Overlay + Drawer */}
      <div
        className={`fixed inset-0 z-40 pointer-events-none transition-opacity ${
          open ? "opacity-100" : "opacity-0"
        }`}
      >
        <div
          className={`absolute inset-0 bg-black/20 transition-opacity ${
            open ? "pointer-events-auto" : ""
          }`}
          onClick={() => !loading && setOpen(false)}
        />

        <aside
          className={`absolute right-0 top-0 bottom-0 w-full sm:w-[420px] bg-white border-l border-[var(--color-border-light)] shadow-2xl flex flex-col transition-transform ${
            open ? "translate-x-0 pointer-events-auto" : "translate-x-full"
          }`}
        >
          {/* Header */}
          <header className="h-14 shrink-0 flex items-center justify-between px-4 border-b border-[var(--color-border-light)] bg-white">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-md bg-[var(--color-primary)] flex items-center justify-center text-white">
                <Sparkles size={14} />
              </div>
              <div className="leading-tight">
                <div className="text-[14px] font-semibold text-[var(--color-primary)]">
                  Asistente Produce First
                </div>
                <div className="text-[10.5px] text-[var(--color-text-tertiary)] font-tabular">
                  Contexto: {pathname}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={clear}
                  className="text-[var(--color-text-tertiary)] hover:text-[var(--color-danger)] p-1.5 rounded-md hover:bg-[var(--color-danger-bg)] transition-colors"
                  aria-label="Limpiar conversación"
                  title="Limpiar conversación"
                >
                  <Trash2 size={16} />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-[var(--color-text-tertiary)] hover:text-[var(--color-text)] p-1.5 rounded-md hover:bg-[var(--color-bg-secondary)] transition-colors"
                aria-label="Cerrar"
              >
                <X size={18} />
              </button>
            </div>
          </header>

          {/* Mensajes */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[var(--color-bg)]">
            {messages.length === 0 ? (
              <EmptyState onPick={(s) => send(s)} disabled={loading} />
            ) : (
              messages.map((m, i) => (
                <Bubble
                  key={i}
                  message={m}
                  streaming={
                    loading &&
                    m.role === "assistant" &&
                    i === messages.length - 1
                  }
                />
              ))
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="shrink-0 border-t border-[var(--color-border-light)] bg-white p-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
              className="flex gap-2 items-end"
            >
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send();
                  }
                }}
                placeholder="Pregunta sobre el negocio…"
                rows={1}
                disabled={loading}
                className="flex-1 resize-none px-3 py-2 text-[13px] border border-[var(--color-border)] rounded-[var(--radius-md)] focus:outline-none focus:border-[var(--color-primary)] disabled:bg-[var(--color-bg-secondary)] disabled:text-[var(--color-text-tertiary)] max-h-32"
                style={{ minHeight: "38px" }}
              />
              {loading ? (
                <button
                  type="button"
                  onClick={cancel}
                  className="shrink-0 bg-[var(--color-danger)] hover:opacity-90 text-white rounded-[var(--radius-md)] px-3 h-[38px] text-[13px] font-medium inline-flex items-center gap-1"
                  aria-label="Cancelar"
                >
                  <X size={14} />
                  Cancelar
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="shrink-0 bg-[var(--color-primary)] hover:bg-[var(--color-primary-light)] disabled:bg-[var(--color-border)] disabled:cursor-not-allowed text-white rounded-[var(--radius-md)] px-3 h-[38px] inline-flex items-center justify-center"
                  aria-label="Enviar"
                >
                  <Send size={16} />
                </button>
              )}
            </form>
            <div className="mt-1.5 text-[10.5px] text-[var(--color-text-tertiary)] text-center">
              Enter para enviar · Shift+Enter para salto de línea
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}

// ---------------- Empty state ----------------

function EmptyState({
  onPick,
  disabled,
}: {
  onPick: (s: string) => void;
  disabled: boolean;
}) {
  return (
    <div className="text-center pt-8 px-2">
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[var(--color-bg-info)] text-[var(--color-primary)] mb-3">
        <Sparkles size={22} />
      </div>
      <h3 className="text-[15px] font-semibold text-[var(--color-primary)] mb-1">
        ¿En qué te ayudo, CFO?
      </h3>
      <p className="text-[12.5px] text-[var(--color-text-secondary)] mb-4">
        Tengo contexto completo del negocio · temporada 25-26 · y de la pantalla
        en la que estás.
      </p>
      <div className="flex flex-col gap-2">
        {SUGERENCIAS.map((s) => (
          <button
            key={s}
            onClick={() => onPick(s)}
            disabled={disabled}
            className="text-left text-[12.5px] bg-white hover:bg-[var(--color-bg-info)] border border-[var(--color-border-light)] hover:border-[var(--color-primary)] rounded-[var(--radius-md)] px-3 py-2 transition-colors disabled:opacity-50 text-[var(--color-text)]"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}

// ---------------- Bubble ----------------

function Bubble({
  message,
  streaming,
}: {
  message: ChatMessage;
  streaming: boolean;
}) {
  if (message.role === "user") {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%]">
          <div className="bg-[var(--color-primary)] text-white text-[13px] px-3 py-2 rounded-[var(--radius-lg)] rounded-br-sm whitespace-pre-wrap leading-relaxed">
            {message.content}
          </div>
          <div className="text-[10px] text-[var(--color-text-tertiary)] text-right mt-0.5 font-tabular">
            {fmtHora(message.ts)}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-start">
      <div className="max-w-[90%]">
        <div className="bg-[var(--color-bg-info)] text-[var(--color-text)] text-[13px] px-3 py-2 rounded-[var(--radius-lg)] rounded-bl-sm leading-relaxed prose-chat">
          {message.content ? (
            <ReactMarkdown
              components={{
                p: ({ children }) => (
                  <p className="my-1 leading-relaxed">{children}</p>
                ),
                ul: ({ children }) => (
                  <ul className="list-disc pl-5 my-1 space-y-0.5">
                    {children}
                  </ul>
                ),
                ol: ({ children }) => (
                  <ol className="list-decimal pl-5 my-1 space-y-0.5">
                    {children}
                  </ol>
                ),
                strong: ({ children }) => (
                  <strong className="font-semibold text-[var(--color-primary)]">
                    {children}
                  </strong>
                ),
                code: ({ children }) => (
                  <code className="bg-white px-1 py-0.5 rounded text-[12px] font-tabular text-[var(--color-primary-dark)]">
                    {children}
                  </code>
                ),
                a: ({ children, href }) => (
                  <a
                    href={href}
                    className="text-[var(--color-info)] underline"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {children}
                  </a>
                ),
                h1: ({ children }) => (
                  <div className="font-semibold text-[14px] mt-2 mb-1 text-[var(--color-primary)]">
                    {children}
                  </div>
                ),
                h2: ({ children }) => (
                  <div className="font-semibold text-[13.5px] mt-2 mb-1 text-[var(--color-primary)]">
                    {children}
                  </div>
                ),
                h3: ({ children }) => (
                  <div className="font-semibold text-[13px] mt-2 mb-1 text-[var(--color-secondary)]">
                    {children}
                  </div>
                ),
              }}
            >
              {message.content}
            </ReactMarkdown>
          ) : (
            <span className="text-[var(--color-text-tertiary)] italic">
              Pensando…
            </span>
          )}
          {streaming && message.content && (
            <span className="inline-block w-1.5 h-3.5 bg-[var(--color-primary)] ml-0.5 animate-pulse align-middle" />
          )}
        </div>
        <div className="text-[10px] text-[var(--color-text-tertiary)] text-left mt-0.5 font-tabular">
          {fmtHora(message.ts)}
        </div>
      </div>
    </div>
  );
}
