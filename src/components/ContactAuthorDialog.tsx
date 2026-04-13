import { useState } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { Mail, Send, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";

export function ContactAuthorDialog({ collapsed }: { collapsed: boolean }) {
  const { t } = useLang();
  const [message, setMessage] = useState("");
  const [contact, setContact] = useState("");
  const [open, setOpen] = useState(false);

  const handleSend = () => {
    if (!message.trim()) {
      toast.error(t("Escreve uma mensagem.", "Please write a message."));
      return;
    }
    const subject = encodeURIComponent("CyberStart Student — Contacto");
    const body = encodeURIComponent(
      `${message}\n\n---\nContacto para resposta: ${contact || "não indicado"}`
    );
    window.open(
      `mailto:jpg.fernandes@gmail.com?subject=${subject}&body=${body}`,
      "_blank"
    );
    toast.success(t("A abrir o teu cliente de e-mail…", "Opening your email client…"));
    setMessage("");
    setContact("");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-all duration-200 w-full"
          title={t("Falar com o Autor", "Contact the Author")}
        >
          <Mail className="h-4 w-4 shrink-0" />
          {!collapsed && <span>{t("Falar com o Autor", "Contact Author")}</span>}
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Mail className="h-5 w-5 text-primary" />
            {t("Falar com o Autor", "Contact the Author")}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 mt-2">
          <div>
            <label className="text-sm font-medium text-foreground block mb-1.5">
              {t("Mensagem", "Message")} *
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              placeholder={t("Escreve a tua mensagem aqui…", "Write your message here…")}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground block mb-1.5">
              {t("Contacto para resposta", "Contact for reply")}
            </label>
            <input
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder={t("E-mail, LinkedIn, etc.", "Email, LinkedIn, etc.")}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
          <button
            onClick={handleSend}
            className="w-full flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:brightness-110 transition-all"
          >
            <Send className="h-4 w-4" />
            {t("Enviar", "Send")}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
