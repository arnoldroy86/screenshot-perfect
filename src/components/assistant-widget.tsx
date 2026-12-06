import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Bot, Mic, MessageCircle, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { contactEmail, openAssistantEvent } from "@/lib/portfolio-data";

type AssistantMode = "chat" | "voice";

export function AssistantWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<AssistantMode>("chat");

  useEffect(() => {
    const open = () => setIsOpen(true);
    window.addEventListener(openAssistantEvent, open);
    return () => window.removeEventListener(openAssistantEvent, open);
  }, []);

  return (
    <div className="assistant-dock">
      {isOpen ? (
        <section className="assistant-panel" role="dialog" aria-modal="false" aria-labelledby="assistant-title">
          <div className="assistant-panel-head">
            <div className="flex items-center gap-3">
              <span className="assistant-avatar"><Bot aria-hidden="true" /></span>
              <div>
                <h2 id="assistant-title" className="font-semibold text-foreground">Arnold’s AI Assistant</h2>
                <p className="text-xs text-muted-foreground">AI connection not configured</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" aria-label="Close assistant" onClick={() => setIsOpen(false)}>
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
            <div className="assistant-message-area" role="tabpanel">
              <div className="assistant-message">
                Hi! I’m Arnold’s AI assistant. Ask me about Arnold’s skills, automation projects, experience, or availability.
              </div>
              <div className="assistant-notice">
                Replies are not connected yet, so I can’t answer questions here. Contact Arnold directly and he’ll get back to you.
              </div>
              <Button asChild className="w-full justify-between">
                <Link to="/contact">Contact Arnold <MessageCircle aria-hidden="true" /></Link>
              </Button>
              <a className="assistant-email" href={`mailto:${contactEmail}`}>{contactEmail}</a>
            </div>
          ) : (
            <div className="assistant-message-area" role="tabpanel">
              <div className="voice-orbit"><Mic aria-hidden="true" /></div>
              <p className="text-center text-sm font-medium text-foreground">Voice assistant unavailable</p>
              <p className="mt-2 text-center text-sm leading-6 text-muted-foreground">
                Voice service has not been connected. Send Arnold a message instead.
              </p>
              <Button disabled className="mt-5 w-full" aria-label="Voice assistant not connected">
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