import React, {
  useState,
  useRef,
  useEffect,
  useContext,
  useCallback
} from "react";
import {Fade} from "react-reveal";
import ReactMarkdown from "react-markdown";
import "./Chatbot.scss";
import StyleContext from "../../contexts/StyleContext";

const SUGGESTED = [
  "How do you approach database scaling?",
  "How do you scale a distributed system?",
  "What's your fraud detection experience?",
  "How do you design a Kafka-based pipeline?",
  "How do you optimise a slow API endpoint?"
];

const CHARS_PER_TICK = 5;
const TICK_MS = 16;

export default function Chatbot() {
  const {isDark} = useContext(StyleContext);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi! I'm Tran's portfolio AI assistant. My knowledge base is loaded with his background, projects, and technical expertise — a live demonstration of context-injection (the core of RAG). Ask me about his experience, or go deep on any backend topic!"
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesRef = useRef(null);
  const prevMessageCountRef = useRef(messages.length);
  const inputRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    const container = messagesRef.current;
    if (!container || messages.length <= 1) return;

    const hasNewMessage = messages.length > prevMessageCountRef.current;
    const scrollTop = container.scrollHeight;

    if (hasNewMessage) {
      container.scrollTo({top: scrollTop, behavior: "smooth"});
    } else {
      container.scrollTop = scrollTop;
    }

    prevMessageCountRef.current = messages.length;
  }, [messages]);

  useEffect(() => () => clearInterval(timerRef.current), []);

  const startTyping = useCallback((fullContent, msgIndex) => {
    let pos = 0;
    setIsTyping(true);
    timerRef.current = setInterval(() => {
      pos = Math.min(pos + CHARS_PER_TICK, fullContent.length);
      setMessages(prev => {
        const updated = [...prev];
        updated[msgIndex] = {
          ...updated[msgIndex],
          displayContent: fullContent.slice(0, pos)
        };
        return updated;
      });
      if (pos >= fullContent.length) {
        clearInterval(timerRef.current);
        setIsTyping(false);
      }
    }, TICK_MS);
  }, []);

  const send = async text => {
    const content = (text ?? input).trim();
    if (!content || isLoading || isTyping) return;

    setInput("");
    const next = [...messages, {role: "user", content}];
    setMessages(next);
    setIsLoading(true);

    if (typeof window.gtag === "function") {
      window.gtag("event", "chatbot_message", {
        message: content.slice(0, 100)
      });
    }

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
          messages: next.map(m => ({role: m.role, content: m.content}))
        })
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);

      const newMsg = {
        role: "assistant",
        content: data.content,
        displayContent: ""
      };
      setMessages([...next, newMsg]);
      startTyping(data.content, next.length);
    } catch (err) {
      setMessages([
        ...next,
        {
          role: "assistant",
          content: `Error: ${err.message}. Please check your API key and try again.`
        }
      ]);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const onKey = e => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <Fade bottom duration={1000} distance="20px">
      <div className={isDark ? "dark-mode main" : "main"} id="chatbot">
        <div className="cb-section">
          <div className="cb-header">
            <h1 className={isDark ? "dark-mode cb-title" : "cb-title"}>
              Portfolio AI Assistant
            </h1>
            <p
              className={
                isDark
                  ? "dark-mode subTitle cb-subtitle"
                  : "subTitle cb-subtitle"
              }
            >
              A live RAG demo — portfolio context injected as a structured
              knowledge base on every request
            </p>
            <div className="cb-tags">
              {[
                "RAG Pattern",
                "Context Injection",
                "Groq / Llama 3.3",
                "Portfolio Knowledge Base"
              ].map(t => (
                <span key={t} className={isDark ? "cb-tag dark" : "cb-tag"}>
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="cb-layout">
            <aside className={isDark ? "cb-panel dark" : "cb-panel"}>
              <p className="cb-panel-heading">📚 Loaded Context</p>
              <ul>
                <li>🏢 8 work experiences</li>
                <li>🎓 MSc Computer Science</li>
                <li>⚙️ Technical skills</li>
                <li>🚀 Featured projects</li>
                <li>🛠️ Services offered</li>
              </ul>
              <div className={isDark ? "cb-how dark" : "cb-how"}>
                <span className="cb-how-label">How it works</span>
                <p>
                  Each message appends the full portfolio as a system prompt —
                  the same context-injection pattern used in production RAG
                  pipelines, with a static corpus for this demo.
                </p>
              </div>
            </aside>

            <div className={isDark ? "cb-window dark" : "cb-window"}>
              <div className="cb-messages" ref={messagesRef}>
                {messages.map((m, i) => {
                  const isLastAssistant =
                    i === messages.length - 1 &&
                    m.role === "assistant" &&
                    m.displayContent !== undefined;
                  const text = isLastAssistant ? m.displayContent : m.content;
                  return (
                    <div key={i} className={`cb-row ${m.role}`}>
                      <div className={`cb-bubble ${m.role}`}>
                        {m.role === "assistant" ? (
                          <span>
                            <ReactMarkdown className="cb-markdown">
                              {text}
                            </ReactMarkdown>
                            {isLastAssistant && isTyping && (
                              <span className="cb-cursor" />
                            )}
                          </span>
                        ) : (
                          m.content
                        )}
                      </div>
                    </div>
                  );
                })}
                {isLoading && (
                  <div className="cb-row assistant">
                    <div className="cb-bubble assistant cb-typing">
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>
                )}
              </div>

              <div className="cb-suggestions">
                {SUGGESTED.map((q, i) => (
                  <button
                    key={i}
                    className={isDark ? "cb-chip dark" : "cb-chip"}
                    onClick={() => send(q)}
                    disabled={isLoading || isTyping}
                  >
                    {q}
                  </button>
                ))}
              </div>

              <div className={isDark ? "cb-input-row dark" : "cb-input-row"}>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={onKey}
                  placeholder="Ask about Tran's experience or any backend topic…"
                  className={isDark ? "cb-input dark" : "cb-input"}
                  disabled={isLoading || isTyping}
                />
                <button
                  className="cb-send"
                  onClick={() => send()}
                  disabled={isLoading || isTyping || !input.trim()}
                  aria-label="Send"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    width="18"
                    height="18"
                  >
                    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Fade>
  );
}
