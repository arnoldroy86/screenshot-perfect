import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Bot, Mic, MessageCircle, Send, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { askAssistant } from "@/lib/server-fns";
import { assistantSuggestions, contactEmail, openAssistantEvent } from "@/lib/portfolio-data";

type AssistantMode = "chat" | "voice";
type ChatMessage = { role: "user" | "assistant"; content: string };

const welcome =
  "Hi! I'm Arnold's AI assistant. Ask me about Arnold's background, AI automation projects, technical skills or availability.";

export function AssistantWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<AssistantMode>("chat");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const open = () => setIsOpen(true);
    window.addEventListener(openAssistantEvent, open);
    return () => window.removeEventListener(openAssistantEvent, open);
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, pending]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || pending) return;
    const next: ChatMessage[] = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setNotice("");
    setPending(true);
    try {
      const result = await askAssistant({ data: { messages: next.slice(-12) } });
      if (result.status === "ok") {
        setMessages([...next, { role: "assistant", content: result.reply }]);
      } else if (result.status === "not_configured") {
        setNotice(
          "The AI service isn't connected yet, so I can't answer. Contact Arnold directly.",
        );
      } else {
        setNotice("I couldn't get an answer just now. Try again, or contact Arnold directly.");
      }
    } catch {
      setNotice("I couldn't get an answer just now. Try again, or contact Arnold directly.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="assistant-dock">
      {isOpen ? (
        <section
          className="assistant-panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="assistant-title"
        >
          <div className="assistant-panel-head">
            <div className="flex items-center gap-3">
              <span className="assistant-avatar">
                <Bot aria-hidden="true" />
              </span>
              <div>
                <h2 id="assistant-title" className="font-semibold text-foreground">
                  Arnold’s AI Assistant
                </h2>
                <p className="text-xs text-muted-foreground">Answers from Arnold’s portfolio</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Close assistant"
              onClick={() => setIsOpen(false)}
            >
              <X aria-hidden="true" />
            </Button>
          </div>

          <div className="assistant-tabs" role="tablist" aria-label="Assistant mode">
            <Button
              variant={mode === "chat" ? "default" : "ghost"}
              role="tab"
              aria-selected={mode === "chat"}
              onClick={() => setMode("chat")}
            >
              <MessageCircle aria-hidden="true" /> Chat
            </Button>
            <Button
              variant={mode === "voice" ? "default" : "ghost"}
              role="tab"
              aria-selected={mode === "voice"}
              onClick={() => setMode("voice")}
            >
              <Mic aria-hidden="true" /> Voice
            </Button>
          </div>

          {mode === "chat" ? (
            <>
              <div className="assistant-message-area" role="tabpanel" aria-live="polite">
                <div className="assistant-message">{welcome}</div>
                {messages.length === 0 ? (
                  <div className="grid gap-2">
                    {assistantSuggestions.map((question) => (
                      <button
                        key={question}
                        type="button"
                        className="assistant-suggestion"
                        onClick={() => send(question)}
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                ) : null}
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`assistant-message ${message.role === "user" ? "assistant-message-user" : ""}`}
                  >
                    {message.content}
                  </div>
                ))}
                {pending ? (
                  <div className="assistant-message" aria-label="Assistant is typing">
                    <span className="typing-dots">
                      <span />
                      <span />
                      <span />
                    </span>
                  </div>
                ) : null}
                {notice ? (
                  <div className="assistant-notice" role="alert">
                    {notice}{" "}
                    <Link to="/contact" className="text-primary underline">
                      Contact Arnold
                    </Link>{" "}
                    or email{" "}
                    <a className="text-primary underline" href={`mailto:${contactEmail}`}>
                      {contactEmail}
                    </a>
                    .
                  </div>
                ) : null}
                <div ref={endRef} />
              </div>
              <form
                className="assistant-input-row"
                onSubmit={(event) => {
                  event.preventDefault();
                  void send(input);
                }}
              >
                <Input
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Ask a question"
                  aria-label="Your question"
                  maxLength={500}
                />
                <Button
                  type="submit"
                  size="icon"
                  aria-label="Send question"
                  disabled={pending || !input.trim()}
                >
                  <Send aria-hidden="true" />
                </Button>
              </form>
            </>
          ) : (
            <div className="assistant-message-area" role="tabpanel">
              <div className="voice-orbit">
                <Mic aria-hidden="true" />
              </div>
              <p className="text-center text-sm font-medium text-foreground">
                Voice assistant unavailable
              </p>
              <p className="text-center text-sm leading-6 text-muted-foreground">
                Voice service has not been connected. Use chat or send Arnold a message instead.
              </p>
              <Button disabled className="w-full" aria-label="Voice assistant not connected">
                <Mic aria-hidden="true" /> Voice connection pending
              </Button>
            </div>
          )}
        </section>
      ) : null}

      <Button
        className="assistant-trigger"
        size="icon"
        aria-label={isOpen ? "Close Arnold’s AI assistant" : "Open Arnold’s AI assistant"}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? <X aria-hidden="true" /> : <MessageCircle aria-hidden="true" />}
      </Button>
    </div>
  );
}
