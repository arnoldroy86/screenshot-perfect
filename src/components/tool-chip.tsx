import {
  Bot,
  Braces,
  Calculator,
  CalendarCheck,
  Database,
  KeyRound,
  Plug,
  Users,
  Webhook,
  Workflow,
  type LucideIcon,
} from "lucide-react";

import { toolLogos } from "@/lib/tool-logos";

// Concepts with no brand logo get a neutral icon instead.
const genericIcons: Record<string, LucideIcon> = {
  "AI Agents": Bot,
  RAG: Database,
  "AI Workflow Automation": Workflow,
  "REST APIs": Braces,
  Webhooks: Webhook,
  "API Authentication": KeyRound,
  "Third-party Integrations": Plug,
  "CRM Systems": Users,
  "Booking Systems": CalendarCheck,
  "Accounting Software": Calculator,
};

export function ToolChip({ name }: { name: string }) {
  const logo = toolLogos[name];
  const Generic = genericIcons[name];

  return (
    <span className="tool-chip">
      {logo ? (
        <span className="tool-logo">
          <svg
            viewBox={logo.viewBox}
            aria-hidden="true"
            focusable="false"
            dangerouslySetInnerHTML={{ __html: logo.markup }}
          />
        </span>
      ) : Generic ? (
        <span className="tool-logo tool-logo-generic">
          <Generic aria-hidden="true" />
        </span>
      ) : null}
      {name}
    </span>
  );
}
