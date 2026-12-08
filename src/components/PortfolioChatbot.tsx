import {
  ArrowRight,
  Copy,
  ExternalLink,
  Maximize2,
  Minimize2,
  RotateCcw,
  Send,
  User,
  X,
} from 'lucide-react';
import { Fragment, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  INITIAL_SUGGESTIONS,
  generatePortfolioReply,
  type ChatAction,
  type ChatTopic,
} from '../data/chatbotEngine';
import { PROFILE, type TabId } from '../data/portfolio';

interface Message {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  topic?: ChatTopic;
  actions?: ChatAction[];
}

interface PortfolioChatbotProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigate: (tab: TabId, inquirySubject?: string) => void;
  onCopyToast: (value: string, label: string) => Promise<boolean> | boolean;
}

interface WordUnit {
  text: string;
  kind: 'text' | 'bold' | 'code';
}

interface ParsedLine {
  type: 'bullet' | 'paragraph' | 'spacer';
  words: WordUnit[];
}

const SESSION_KEY = 'portfolio-ai-chat-v3';

const PLACEHOLDERS = [
  'Ask about his Databricks migrations...',
  'Ask if he can build a React & FastAPI app...',
  'Ask about TMNSA Lakehouse architecture...',
  'Ask about freelance availability or timelines...',
];

const WELCOME_MESSAGE: Message = {
  id: 'welcome',
  sender: 'assistant',
  topic: 'general',
  text: `Hey! Ask me anything about **${PROFILE.shortName}'s** work — from **Databricks Lakehouse** architectures and **Full-Stack Web** development to certifications or freelance availability.`,
};

/** Custom geometric AI core icon */
function AiCoreIcon({ className = 'h-4 w-4', animate = false }: { className?: string; animate?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle
        cx="12"
        cy="12"
        r="9.25"
        stroke="currentColor"
        strokeOpacity="0.32"
        strokeWidth="1.25"
        strokeDasharray="4 3"
        className={animate ? 'animate-ai-orbit' : undefined}
      />
      <path
        d="M12 4.2L13.95 10.05L19.8 12L13.95 13.95L12 19.8L10.05 13.95L4.2 12L10.05 10.05L12 4.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

function splitIntoWords(raw: string, kind: WordUnit['kind']): WordUnit[] {
  if (kind === 'code') {
    return [{ text: raw, kind: 'code' }];
  }
  return raw
    .split(/(\s+)/)
    .filter(Boolean)
    .map((part) => ({ text: part, kind }));
}

function parseSpansToWords(raw: string): WordUnit[] {
  const words: WordUnit[] = [];
  const parts = raw.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean);

  for (const part of parts) {
    if (part.startsWith('**') && part.endsWith('**')) {
      words.push(...splitIntoWords(part.slice(2, -2), 'bold'));
    } else if (part.startsWith('`') && part.endsWith('`')) {
      words.push(...splitIntoWords(part.slice(1, -1), 'code'));
    } else {
      words.push(...splitIntoWords(part, 'text'));
    }
  }
  return words;
}

function parseFormattedLines(text: string): { lines: ParsedLine[]; totalWords: number } {
  let totalWords = 0;
  const lines: ParsedLine[] = text.split('\n').map((rawLine) => {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      return { type: 'spacer', words: [] };
    }
    if (trimmed.startsWith('• ')) {
      const words = parseSpansToWords(trimmed.slice(2));
      totalWords += words.length;
      return { type: 'bullet', words };
    }
    const words = parseSpansToWords(trimmed);
    totalWords += words.length;
    return { type: 'paragraph', words };
  });

  return { lines, totalWords };
}

function StreamedFormattedMessage({
  text,
  wordLimit,
  showCursor,
}: {
  text: string;
  wordLimit?: number;
  showCursor: boolean;
}) {
  const { lines, totalWords } = useMemo(() => parseFormattedLines(text), [text]);
  const limit = wordLimit === undefined ? totalWords : wordLimit;
  const isAnimatedStream = wordLimit !== undefined;

  let remaining = limit;
  const activeCursorLineIdx = (() => {
    let acc = 0;
    for (let i = 0; i < lines.length; i++) {
      acc += lines[i].words.length;
      if (limit <= acc || i === lines.length - 1) return i;
    }
    return lines.length - 1;
  })();

  return (
    <div className="space-y-1.5">
      {lines.map((line, lineIdx) => {
        if (line.type === 'spacer') {
          return remaining > 0 ? <div key={lineIdx} className="h-1" /> : null;
        }
        if (remaining <= 0 && lineIdx > 0) return null;

        const visibleWords = line.words.slice(0, remaining);
        remaining = Math.max(0, remaining - line.words.length);

        const renderedWords = visibleWords.map((word, wIdx) => {
          const isWhitespace = /^\s+$/.test(word.text);
          if (isWhitespace) {
            return <Fragment key={wIdx}>{word.text}</Fragment>;
          }

          if (word.kind === 'code') {
            return (
              <code
                key={wIdx}
                className={`${isAnimatedStream ? 'animate-ai-word ' : ''}border border-black/15 bg-black/5 px-1 py-0.5 font-mono text-[11px] dark:border-[#F0F0FA]/20 dark:bg-white/10`}
              >
                {word.text}
              </code>
            );
          }

          if (word.kind === 'bold') {
            return (
              <strong
                key={wIdx}
                className={`${isAnimatedStream ? 'animate-ai-word ' : ''}font-semibold`}
              >
                {word.text}
              </strong>
            );
          }

          return (
            <span key={wIdx} className={isAnimatedStream ? 'animate-ai-word' : undefined}>
              {word.text}
            </span>
          );
        });

        const cursorEl =
          showCursor && lineIdx === activeCursorLineIdx ? (
            <span
              aria-hidden="true"
              className="animate-ai-cursor ml-0.5 inline-block h-3.5 w-[2px] translate-y-[2px] bg-current"
            />
          ) : null;

        if (line.type === 'bullet') {
          return (
            <div key={lineIdx} className="flex items-start gap-2">
              <span className="mt-1.5 h-1 w-1 shrink-0 bg-current opacity-70" />
              <span>
                {renderedWords}
                {cursorEl}
              </span>
            </div>
          );
        }

        return (
          <p key={lineIdx}>
            {renderedWords}
            {cursorEl}
          </p>
        );
      })}
    </div>
  );
}

function isValidStoredMessage(item: unknown): item is Message {
  if (!item || typeof item !== 'object') return false;
  const candidate = item as Partial<Message>;
  return (
    typeof candidate.id === 'string' &&
    (candidate.sender === 'assistant' || candidate.sender === 'user') &&
    typeof candidate.text === 'string'
  );
}

function loadInitialMessages(): Message[] {
  if (typeof window === 'undefined') return [WELCOME_MESSAGE];
  try {
    const raw = window.sessionStorage.getItem(SESSION_KEY);
    if (!raw) return [WELCOME_MESSAGE];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [WELCOME_MESSAGE];
    const valid = parsed.filter(isValidStoredMessage);
    return valid.length > 0 ? valid : [WELCOME_MESSAGE];
  } catch {
    return [WELCOME_MESSAGE];
  }
}

export function PortfolioChatbot({
  open,
  onOpenChange,
  onNavigate,
  onCopyToast,
}: PortfolioChatbotProps) {
  const [messages, setMessages] = useState<Message[]>(loadInitialMessages);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamedWords, setStreamedWords] = useState<number>(0);
  const [expanded, setExpanded] = useState(false);
  const [placeholderIdx, setPlaceholderIdx] = useState(0);
  const [inputFocused, setInputFocused] = useState(false);

  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const thinkTimerRef = useRef<number | null>(null);
  const streamTimerRef = useRef<number | null>(null);

  const lastTopic: ChatTopic =
    [...messages].reverse().find((m) => m.sender === 'assistant' && m.topic)?.topic ?? 'general';
  const showStarterChips = messages.length === 1 && !isThinking && !isStreaming;

  useEffect(() => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(messages));
    } catch {
      // Ignore storage failures
    }
  }, [messages]);

  useEffect(() => {
    if (!open || inputFocused || input.length > 0) return;
    const timer = window.setInterval(() => {
      setPlaceholderIdx((prev) => (prev + 1) % PLACEHOLDERS.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [open, inputFocused, input]);

  useEffect(() => {
    if (!open) return;
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 80);
    return () => window.clearTimeout(focusTimer);
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isThinking, streamedWords, open]);

  useEffect(() => {
    return () => {
      if (thinkTimerRef.current !== null) window.clearTimeout(thinkTimerRef.current);
      if (streamTimerRef.current !== null) window.clearInterval(streamTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  const clearActiveTimers = () => {
    if (thinkTimerRef.current !== null) {
      window.clearTimeout(thinkTimerRef.current);
      thinkTimerRef.current = null;
    }
    if (streamTimerRef.current !== null) {
      window.clearInterval(streamTimerRef.current);
      streamTimerRef.current = null;
    }
  };

  const sendQuestion = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || isThinking || isStreaming) return;

    clearActiveTimers();
    const userTurns = messages.filter((m) => m.sender === 'user').length + 1;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsThinking(true);

    // Realistic short response pause (380-600ms)
    const thinkDelay = 380 + Math.min(220, trimmed.length * 4);

    thinkTimerRef.current = window.setTimeout(() => {
      const reply = generatePortfolioReply(trimmed, lastTopic, userTurns);
      const { totalWords } = parseFormattedLines(reply.text);

      const botMessage: Message = {
        id: `bot-${Date.now() + 1}`,
        sender: 'assistant',
        topic: reply.topic,
        text: reply.text,
        actions: reply.actions,
      };

      setIsThinking(false);
      setMessages((prev) => [...prev, botMessage]);
      setIsStreaming(true);
      setStreamedWords(0);

      let current = 0;
      streamTimerRef.current = window.setInterval(() => {
        current += 2;
        if (current >= totalWords) {
          if (streamTimerRef.current !== null) {
            window.clearInterval(streamTimerRef.current);
            streamTimerRef.current = null;
          }
          setStreamedWords(totalWords);
          setIsStreaming(false);
        } else {
          setStreamedWords(current);
        }
      }, 28);
    }, thinkDelay);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendQuestion(input);
  };

  const handleReset = () => {
    clearActiveTimers();
    setIsThinking(false);
    setIsStreaming(false);
    setStreamedWords(0);
    setMessages([WELCOME_MESSAGE]);
    try {
      window.sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // Ignore
    }
  };

  const handleActionClick = (action: ChatAction) => {
    if (action.copyValue && action.copyLabel) {
      void onCopyToast(action.copyValue, action.copyLabel);
      return;
    }
    if (action.externalUrl) {
      try {
        const safeUrl = new URL(action.externalUrl);
        if (safeUrl.protocol === 'https:') {
          window.open(safeUrl.toString(), '_blank', 'noopener,noreferrer');
        }
      } catch {
        // Ignore invalid URLs
      }
      return;
    }
    if (action.tab) {
      onNavigate(action.tab, action.inquirySubject);
      onOpenChange(false);
    }
  };

  return (
    <div className="no-print fixed right-5 bottom-5 z-50 sm:right-6 sm:bottom-6">
      {/* Chat Drawer */}
      {open && (
        <section
          aria-label="Sai Mukhesh Assistant"
          className={`animate-chat-open mb-3.5 flex flex-col overflow-hidden border border-black/20 bg-white text-[#0A0A0D] shadow-2xl transition-[width,height] duration-300 dark:border-[#F0F0FA]/25 dark:bg-[#050507] dark:text-[#F0F0FA] ${
            expanded
              ? 'h-[min(690px,calc(100dvh-7rem))] w-[calc(100vw-2.5rem)] sm:w-[540px]'
              : 'h-[min(570px,calc(100dvh-7rem))] w-[calc(100vw-2.5rem)] sm:w-[425px]'
          }`}
        >
          {/* Natural Assistant Header */}
          <div className="flex items-center justify-between border-b border-black/15 bg-[#F7F7FA] px-4 py-3.5 dark:border-[#F0F0FA]/15 dark:bg-black">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-black/20 bg-black text-white dark:border-[#F0F0FA]/30 dark:bg-[#F0F0FA] dark:text-black">
                <AiCoreIcon className="h-4 w-4" animate={isThinking || isStreaming} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display text-sm font-bold uppercase tracking-[0.12em]">
                    SAI MUKHESH // AI
                  </span>
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </div>
                <div className="font-mono text-[9px] uppercase tracking-[0.16em] opacity-60">
                  {isThinking
                    ? 'THINKING...'
                    : isStreaming
                      ? 'WRITING...'
                      : 'ONLINE · PORTFOLIO ASSISTANT'}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-label={expanded ? 'Compact chat view' : 'Expand chat view'}
                title={expanded ? 'Compact view' : 'Expand view'}
                className="hidden h-7 w-7 items-center justify-center rounded-full border border-black/15 opacity-70 transition-all hover:bg-black hover:text-white hover:opacity-100 sm:flex dark:border-[#F0F0FA]/20 dark:hover:bg-[#F0F0FA] dark:hover:text-black"
              >
                {expanded ? (
                  <Minimize2 className="h-3 w-3" />
                ) : (
                  <Maximize2 className="h-3 w-3" />
                )}
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label="New conversation"
                title="New conversation"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-black/15 opacity-70 transition-all hover:bg-black hover:text-white hover:opacity-100 dark:border-[#F0F0FA]/20 dark:hover:bg-[#F0F0FA] dark:hover:text-black"
              >
                <RotateCcw className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                aria-label="Close AI assistant"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-black/15 opacity-70 transition-all hover:bg-black hover:text-white hover:opacity-100 dark:border-[#F0F0FA]/20 dark:hover:bg-[#F0F0FA] dark:hover:text-black"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Message Feed */}
          <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
            {messages.map((msg, idx) => {
              const isUser = msg.sender === 'user';
              const isLatestBot = !isUser && idx === messages.length - 1;
              const currentlyStreaming = isLatestBot && isStreaming;
              const finishedRendering = !currentlyStreaming;

              return (
                <div key={msg.id} className="animate-msg-enter space-y-2.5">
                  <div className={`flex items-start gap-2.5 ${isUser ? 'flex-row-reverse' : ''}`}>
                    <div
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-[10px] ${
                        isUser
                          ? 'border-black bg-black text-white dark:border-[#F0F0FA] dark:bg-[#F0F0FA] dark:text-black'
                          : 'border-black/20 bg-[#F4F5F8] text-black dark:border-[#F0F0FA]/20 dark:bg-[#0B0B0E] dark:text-[#F0F0FA]'
                      }`}
                    >
                      {isUser ? (
                        <User className="h-3 w-3" />
                      ) : (
                        <AiCoreIcon className="h-3.5 w-3.5" animate={currentlyStreaming} />
                      )}
                    </div>

                    <div className="max-w-[85%]">
                      <div
                        className={`border px-3.5 py-2.5 text-xs leading-relaxed transition-all duration-300 sm:text-[13px] ${
                          isUser
                            ? 'border-black bg-black text-white dark:border-[#F0F0FA] dark:bg-[#F0F0FA] dark:text-black'
                            : currentlyStreaming
                              ? 'animate-ai-reply border-black/30 border-l-2 border-l-black bg-[#F4F5F8] text-[#0A0A0D] dark:border-[#F0F0FA]/35 dark:border-l-[#F0F0FA] dark:bg-[#0B0B0E] dark:text-[#F0F0FA]'
                              : 'border-black/12 bg-[#F4F5F8] text-[#0A0A0D] dark:border-[#F0F0FA]/15 dark:bg-[#0B0B0E] dark:text-[#F0F0FA]'
                        }`}
                      >
                        {isUser ? (
                          <p>{msg.text}</p>
                        ) : (
                          <StreamedFormattedMessage
                            text={msg.text}
                            wordLimit={currentlyStreaming ? streamedWords : undefined}
                            showCursor={currentlyStreaming}
                          />
                        )}
                      </div>

                      {!isUser && finishedRendering && msg.id !== 'welcome' && (
                        <button
                          type="button"
                          onClick={() =>
                            onCopyToast(msg.text.replace(/\*\*|`/g, ''), 'Reply')
                          }
                          aria-label="Copy response"
                          title="Copy response"
                          className="mt-1 inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.12em] opacity-40 transition-opacity hover:opacity-95"
                        >
                          <Copy className="h-2.5 w-2.5" />
                          <span>COPY</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Contextual Action Link (when relevant) */}
                  {!isUser && finishedRendering && msg.actions && msg.actions.length > 0 && (
                    <div className="animate-msg-enter flex flex-wrap gap-1.5 pl-8">
                      {msg.actions.map((action) => (
                        <button
                          key={action.label}
                          type="button"
                          onClick={() => handleActionClick(action)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-black/30 bg-white px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors hover:bg-black hover:text-white dark:border-[#F0F0FA]/30 dark:bg-black dark:hover:bg-[#F0F0FA] dark:hover:text-black"
                        >
                          <span>{action.label}</span>
                          {action.externalUrl ? (
                            <ExternalLink className="h-2.5 w-2.5" />
                          ) : (
                            <ArrowRight className="h-2.5 w-2.5" />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Initial Starter Prompts (only before first user message) */}
            {showStarterChips && (
              <div className="animate-msg-enter flex flex-wrap gap-1.5 pl-8 pt-1">
                {INITIAL_SUGGESTIONS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendQuestion(prompt)}
                    className="rounded-full border border-black/15 px-3 py-1.5 text-left text-[11px] opacity-75 transition-all hover:border-black hover:bg-black hover:text-white hover:opacity-100 dark:border-[#F0F0FA]/20 dark:hover:border-[#F0F0FA] dark:hover:bg-[#F0F0FA] dark:hover:text-black"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {/* Animated Thinking Wave */}
            {isThinking && (
              <div className="animate-msg-enter flex items-center gap-2.5">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-black/20 bg-[#F4F5F8] dark:border-[#F0F0FA]/20 dark:bg-[#0B0B0E]">
                  <AiCoreIcon className="h-3.5 w-3.5" animate />
                </div>
                <div className="flex items-center gap-2.5 border border-black/12 bg-[#F4F5F8] px-3.5 py-2.5 dark:border-[#F0F0FA]/15 dark:bg-[#0B0B0E]">
                  <div className="flex h-3.5 items-center gap-1" aria-hidden="true">
                    <span className="animate-ai-wave-1 h-3 w-0.5 bg-current" />
                    <span className="animate-ai-wave-2 h-3 w-0.5 bg-current" />
                    <span className="animate-ai-wave-3 h-3 w-0.5 bg-current" />
                  </div>
                </div>
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Animated Text Box Bar */}
          <form
            onSubmit={handleSubmit}
            className="relative border-t border-black/15 bg-[#F7F7FA] p-3 dark:border-[#F0F0FA]/15 dark:bg-black"
          >
            {/* Sweeping hairline animation across top of input area while focusing or responding */}
            {(inputFocused || isThinking || isStreaming) && (
              <span
                aria-hidden="true"
                className="ai-input-active-bar pointer-events-none absolute top-0 right-0 left-0 h-[1.5px]"
              />
            )}

            <div className="ai-input-shell flex items-center gap-2 rounded-full border border-black/20 bg-white p-1.5 pl-4 focus-within:border-black dark:border-[#F0F0FA]/25 dark:bg-[#050507] dark:focus-within:border-[#F0F0FA]">
              <div className="relative flex-1">
                {!input && !inputFocused && (
                  <span
                    key={placeholderIdx}
                    aria-hidden="true"
                    className="animate-ai-placeholder pointer-events-none absolute inset-y-0 left-0 flex items-center truncate text-xs sm:text-[13px]"
                  >
                    {PLACEHOLDERS[placeholderIdx]}
                  </span>
                )}
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onFocus={() => setInputFocused(true)}
                  onBlur={() => setInputFocused(false)}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={inputFocused ? 'Type a question...' : ''}
                  aria-label="Ask a question"
                  className="w-full bg-transparent py-1 text-xs placeholder:opacity-45 focus:outline-none sm:text-[13px]"
                />
              </div>
              <button
                type="submit"
                disabled={!input.trim() || isThinking || isStreaming}
                aria-label="Send message"
                className="group flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black text-white transition-all duration-200 hover:scale-105 active:scale-90 disabled:opacity-35 disabled:hover:scale-100 dark:bg-[#F0F0FA] dark:text-black"
              >
                <Send className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" />
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Floating ASK AI Launcher */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => onOpenChange(!open)}
          aria-expanded={open}
          aria-label={open ? 'Close AI Assistant' : 'Open AI Assistant'}
          className={`group inline-flex items-center gap-2.5 rounded-full border border-black bg-black px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:-translate-y-0.5 dark:border-[#F0F0FA] dark:bg-[#F0F0FA] dark:text-black ${
            open ? 'shadow-2xl' : 'ai-launcher-halo'
          }`}
        >
          {open ? (
            <>
              <X className="h-4 w-4 transition-transform duration-200 group-hover:rotate-90" />
              <span>CLOSE</span>
            </>
          ) : (
            <>
              <AiCoreIcon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" animate />
              <span>ASK AI</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
