import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import Markdown from "react-markdown";

const MAX_CHARS = 1500;

const SUGGESTIONS: { title: string; prompt: string; icon: ReactNode }[] = [
  {
    title: "Work at Ghum Nepal",
    prompt: "What did Anup build at Ghum Nepal Innovation?",
    icon: <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6" />,
  },
  {
    title: "AWS & serverless",
    prompt: "How experienced is Anup with AWS and serverless?",
    icon: <path d="M7 18a4 4 0 0 1-.6-7.96A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9H7Z" />,
  },
  {
    title: "Best projects",
    prompt: "What are Anup's most impressive projects?",
    icon: <path d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7L12 3Z" />,
  },
  {
    title: "Check job fit",
    prompt: "I'll paste a job description. Can you tell me how well Anup fits it?",
    icon: <path d="M9 12l2 2 4-4M4 6h16v12H4z" />,
  },
];

function Icon({ children, className = "size-4" }: { children: ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const SparkIcon = ({ className }: { className?: string }) => (
  <Icon className={className}>
    <path d="M12 3v3M12 18v3M3 12h3M18 12h3M12 8l1.5 2.5L16 12l-2.5 1.5L12 16l-1.5-2.5L8 12l2.5-1.5L12 8Z" />
  </Icon>
);

function Avatar({ size = "size-7" }: { size?: string }) {
  return (
    <span className={`relative block shrink-0 ${size}`}>
      <img src="/assets/Anup.jpg" alt="" width={40} height={40} className="block size-full rounded-full object-cover ring-2 ring-bg" />
    </span>
  );
}

function ChatMarkdown({ text, onNavigate }: { text: string; onNavigate: () => void }) {
  return (
    <Markdown
      components={{
        a: ({ href = "", children }) => {
          const internal = href.startsWith("#");
          return (
            <a
              href={href}
              onClick={internal ? onNavigate : undefined}
              target={internal ? undefined : "_blank"}
              rel={internal ? undefined : "noreferrer"}
              className="font-medium text-primary underline decoration-primary/30 underline-offset-2 hover:decoration-primary"
            >
              {children}
            </a>
          );
        },
        ul: ({ children }) => <ul className="my-2 list-disc space-y-1 pl-5 marker:text-primary/60">{children}</ul>,
        ol: ({ children }) => <ol className="my-2 list-decimal space-y-1 pl-5 marker:text-muted">{children}</ol>,
        p: ({ children }) => <p className="my-2 first:mt-0 last:mb-0">{children}</p>,
        strong: ({ children }) => <strong className="font-semibold text-heading">{children}</strong>,
        code: ({ children }) => <code className="rounded bg-surface px-1 py-0.5 text-[0.85em]">{children}</code>,
      }}
    >
      {text}
    </Markdown>
  );
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard.writeText(text).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        });
      }}
      className="inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-[11px] text-muted opacity-0 transition-opacity hover:bg-surface hover:text-heading focus-visible:opacity-100 group-hover:opacity-100"
    >
      <Icon className="size-3.5">
        {copied ? <path d="M5 12l5 5L20 7" /> : <path d="M9 9h10v10H9zM5 15V5h10" />}
      </Icon>
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const { messages, setMessages, sendMessage, status, error, stop, regenerate, clearError } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });
  const busy = status === "submitted" || status === "streaming";
  const empty = messages.length === 0;

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, status]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 128)}px`;
  }, [input]);

  const send = (text: string) => {
    const value = text.trim();
    if (!value || busy) return;
    sendMessage({ text: value.slice(0, MAX_CHARS) });
    setInput("");
  };

  const reset = () => {
    stop();
    clearError();
    setMessages([]);
    inputRef.current?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Escape") setOpen(false);
    if (e.key === "Enter" && !e.shiftKey) {
      if (e.nativeEvent.isComposing || e.keyCode === 229) return;
      e.preventDefault();
      send(input);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="chat-panel"
        aria-label={open ? "Close chat assistant" : "Ask Anup's AI assistant"}
        className={`fixed bottom-5 left-5 z-[60] flex h-14 items-center gap-2.5 rounded-full bg-heading pl-2 text-white shadow-xl shadow-black/15 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-fg ${
          open ? "w-14 justify-center pl-0 max-sm:hidden" : "pr-5"
        }`}
      >
        {open ? (
          <Icon className="size-5">
            <path d="M6 9l6 6 6-6" />
          </Icon>
        ) : (
          <>
            <span className="relative">
              <Avatar size="size-10" />
              <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full bg-emerald-500 ring-2 ring-heading" />
            </span>
            <span className="flex flex-col items-start leading-tight">
              <span className="text-sm font-semibold">Ask my AI</span>
              <span className="text-[11px] text-white/60">About my work</span>
            </span>
          </>
        )}
      </button>

      {open && (
        <section
          id="chat-panel"
          role="dialog"
          aria-label="Chat with Anup's AI assistant"
          className="chat-pop fixed inset-0 z-[61] flex flex-col overflow-hidden bg-bg sm:inset-auto sm:bottom-24 sm:left-5 sm:h-[min(40rem,calc(100dvh-8rem))] sm:w-[25rem] sm:rounded-3xl sm:shadow-2xl sm:shadow-black/15 sm:ring-1 sm:ring-line"
        >
          <header className="flex items-center gap-3 border-b border-line px-4 py-3">
            <span className="relative shrink-0">
              <Avatar size="size-9" />
              <span className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full bg-emerald-500 ring-2 ring-bg" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="text-sm font-semibold text-heading">{"Anup's AI Assistant"}</h2>
              <p className="text-xs text-muted">Online · replies instantly</p>
            </div>
            {!empty && (
              <button
                type="button"
                onClick={reset}
                className="flex size-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface hover:text-heading"
                aria-label="Start a new chat"
                title="New chat"
              >
                <Icon>
                  <path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4" />
                </Icon>
              </button>
            )}
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex size-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface hover:text-heading"
              aria-label="Close chat"
            >
              <Icon>
                <path d="M6 6l12 12M18 6L6 18" />
              </Icon>
            </button>
          </header>

          <div ref={listRef} className="flex-1 overflow-y-auto px-4 py-5 text-sm leading-relaxed" aria-live="polite">
            {empty ? (
              <div className="flex min-h-full flex-col justify-end gap-5">
                <div className="flex flex-col items-start gap-3">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <SparkIcon className="size-6" />
                  </span>
                  <div>
                    <p className="text-xl font-semibold tracking-tight text-heading">{"Hi there, I'm Anup's assistant."}</p>
                    <p className="mt-1 text-muted">
                      Ask about his experience, projects or skills, or paste a job description to see how he fits.
                    </p>
                  </div>
                </div>
                <ul className="grid grid-cols-2 gap-2" aria-label="Suggested questions">
                  {SUGGESTIONS.map((s) => (
                    <li key={s.title}>
                      <button
                        type="button"
                        onClick={() => send(s.prompt)}
                        className="flex size-full flex-col items-start gap-2 rounded-2xl p-3 text-left ring-1 ring-line transition-all hover:-translate-y-0.5 hover:bg-surface hover:ring-primary/30"
                      >
                        <span className="text-primary">
                          <Icon>{s.icon}</Icon>
                        </span>
                        <span className="text-xs font-medium text-heading">{s.title}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <ol className="flex flex-col gap-5">
                {messages.map((m, i) => {
                  const text = m.parts.map((p) => (p.type === "text" ? p.text : "")).join("");
                  const isUser = m.role === "user";
                  const streamingThis = status === "streaming" && i === messages.length - 1;
                  return (
                    <li key={m.id} className={`chat-in flex gap-2.5 ${isUser ? "justify-end" : ""}`}>
                      <span className="sr-only">{isUser ? "You said:" : "Assistant said:"}</span>
                      {isUser ? (
                        <p className="max-w-[85%] whitespace-pre-wrap rounded-3xl rounded-br-md bg-primary px-4 py-2.5 text-white">
                          {text}
                        </p>
                      ) : (
                        <>
                          <Avatar />
                          <div className="group min-w-0 flex-1 pt-0.5 text-fg">
                            <ChatMarkdown text={text} onNavigate={() => setOpen(false)} />
                            {streamingThis && (
                              <span className="ml-0.5 inline-block h-4 w-1.5 animate-pulse rounded-sm bg-primary/60 align-middle" />
                            )}
                            {!streamingThis && text && (
                              <div className="-ml-1.5 mt-1">
                                <CopyButton text={text} />
                              </div>
                            )}
                          </div>
                        </>
                      )}
                    </li>
                  );
                })}

                {status === "submitted" && (
                  <li className="chat-in flex items-center gap-2.5">
                    <Avatar />
                    <span className="flex gap-1 rounded-full bg-surface px-3 py-2.5" aria-label="Assistant is typing">
                      {[0, 1, 2].map((d) => (
                        <span
                          key={d}
                          className="size-1.5 animate-bounce rounded-full bg-muted"
                          style={{ animationDelay: `${d * 150}ms` }}
                        />
                      ))}
                    </span>
                  </li>
                )}

                {error && (
                  <li role="alert" className="flex items-start gap-2.5 rounded-2xl bg-primary/5 p-3 text-xs ring-1 ring-primary/15">
                    <span className="text-primary">
                      <Icon>
                        <path d="M12 8v5M12 16.5v.01M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
                      </Icon>
                    </span>
                    <p className="flex-1 text-fg">
                      {"I couldn't answer that right now. "}
                      <button type="button" onClick={() => regenerate()} className="font-semibold text-primary underline">
                        Try again
                      </button>{" "}
                      or{" "}
                      <a href="#contact" onClick={() => setOpen(false)} className="font-semibold text-primary underline">
                        contact Anup
                      </a>
                      .
                    </p>
                  </li>
                )}
              </ol>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="px-3 pb-3"
          >
            <div className="flex items-end gap-2 rounded-3xl bg-surface p-1.5 pl-4 ring-1 ring-transparent transition-shadow focus-within:bg-bg focus-within:ring-primary/40 focus-within:shadow-lg focus-within:shadow-primary/5">
              <label htmlFor="chat-input" className="sr-only">
                Your message
              </label>
              <textarea
                id="chat-input"
                ref={inputRef}
                rows={1}
                value={input}
                maxLength={MAX_CHARS}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Ask anything about Anup..."
                className="max-h-32 flex-1 resize-none bg-transparent py-2 text-sm text-fg outline-none placeholder:text-muted focus-visible:outline-none"
              />
              {busy ? (
                <button
                  type="button"
                  onClick={() => stop()}
                  className="flex size-9 shrink-0 items-center justify-center rounded-full bg-heading text-white"
                  aria-label="Stop generating"
                >
                  <span className="size-2.5 rounded-[3px] bg-white" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-white transition-all hover:bg-primary-dark disabled:bg-line disabled:text-muted"
                  aria-label="Send message"
                >
                  <Icon className="size-4">
                    <path d="M12 19V5M5 12l7-7 7 7" />
                  </Icon>
                </button>
              )}
            </div>
            <p className="mt-2 flex items-center justify-between px-2 text-[10px] text-muted">
              <span>AI can make mistakes. Verify important details.</span>
              {input.length > MAX_CHARS * 0.8 && (
                <span className="tabular-nums">
                  {input.length}/{MAX_CHARS}
                </span>
              )}
            </p>
          </form>
        </section>
      )}
    </>
  );
}
