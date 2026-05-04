import { useState, useRef, useEffect } from "react";
import { X, Send, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import senacaLogo from "@/assets/senaca-logo-white-bg.jpg";

interface Message {
  text: string;
  isBot: boolean;
}

const quickQuestions = [
  "What services do you offer?",
  "How can I get a quote?",
  "What are your operating hours?",
  "Where are you located?",
];

const botResponses: Record<string, string> = {
  services: "We offer Private Security, CCTV & Surveillance, Risk Management, VIP Protection, Background Checks, and Security Consulting across East Africa.",
  quote: "You can request a quote through our Contact page or call us at +254 700 000 000. We respond the same day!",
  hours: "Our office is open Monday–Friday, 8:00 AM – 6:00 PM EAT. Our security operations run 24/7, 365 days a year.",
  location: "We're located in Westlands, Nairobi, Kenya. We provide services across Kenya, Uganda, Tanzania, and the wider East Africa region.",
  default: "Thank you for your message. For specific inquiries, please call us at +254 700 000 000 or visit our Contact page.",
};

function getResponse(msg: string): string {
  const lower = msg.toLowerCase();
  if (lower.includes("service") || lower.includes("offer")) return botResponses.services;
  if (lower.includes("quote") || lower.includes("price") || lower.includes("cost")) return botResponses.quote;
  if (lower.includes("hour") || lower.includes("time") || lower.includes("open")) return botResponses.hours;
  if (lower.includes("location") || lower.includes("where") || lower.includes("address")) return botResponses.location;
  return botResponses.default;
}

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { text: "Hello! Welcome to Senaca EA. How can I help you today?", isBot: true },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEnd = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEnd.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = (text: string) => {
    setMessages((prev) => [...prev, { text, isBot: false }]);
    setInput("");
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [...prev, { text: getResponse(text), isBot: true }]);
    }, 800);
  };

  return (
    <>
      {/* Toggle — pill style */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-50 flex items-center gap-2 sm:gap-3 pl-2.5 sm:pl-3 pr-4 sm:pr-5 py-2 sm:py-2.5 rounded-full bg-primary shadow-[var(--shadow-elevated)] hover:shadow-[0_20px_60px_-10px_hsl(299_76%_27%/0.4)] transition-shadow"
          >
            <img src={senacaLogo} alt="" className="w-6 h-6 sm:w-7 sm:h-7 rounded-full object-cover" />
            <span className="text-xs sm:text-sm font-semibold text-primary-foreground">Chat with us</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 350, damping: 28 }}
            className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-50 w-[calc(100vw-2rem)] sm:w-80 md:w-[360px] max-w-[360px] rounded-2xl overflow-hidden bg-background border border-border"
            style={{ boxShadow: "0 25px 80px -15px hsl(299 76% 20% / 0.35)" }}
          >
            {/* Header */}
            <div className="bg-primary px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-primary-foreground/15 flex items-center justify-center overflow-hidden">
                  <img src={senacaLogo} alt="" className="w-6 h-6 rounded-full object-cover" />
                </div>
                <div>
                  <p className="text-primary-foreground font-semibold text-sm leading-tight">Senaca EA</p>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                    <p className="text-primary-foreground/50 text-[11px]">Online now</p>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
              >
                <ChevronUp className="w-4 h-4 text-primary-foreground rotate-180" />
              </button>
            </div>

            {/* Messages */}
            <div className="h-64 sm:h-72 overflow-y-auto p-3 sm:p-4 space-y-3 bg-secondary/50">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex ${msg.isBot ? "justify-start" : "justify-end"}`}
                >
                  <div
                    className={`max-w-[85%] sm:max-w-[80%] px-3 sm:px-3.5 py-2.5 text-sm leading-relaxed ${
                      msg.isBot
                        ? "bg-background text-foreground rounded-2xl rounded-bl-md border border-border shadow-sm"
                        : "bg-primary text-primary-foreground rounded-2xl rounded-br-md"
                    }`}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-background rounded-2xl rounded-bl-md border border-border px-4 py-3 shadow-sm flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40 animate-bounce [animation-delay:0ms]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40 animate-bounce [animation-delay:150ms]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40 animate-bounce [animation-delay:300ms]" />
                  </div>
                </motion.div>
              )}
              <div ref={messagesEnd} />
            </div>

            {/* Quick Questions */}
            {messages.length <= 2 && (
              <div className="px-3 sm:px-4 py-2.5 bg-background border-t border-border flex flex-wrap gap-1.5">
                {quickQuestions.map((q) => (
                  <button
                    key={q}
                    onClick={() => sendMessage(q)}
                    className="text-[10px] sm:text-[11px] px-2.5 sm:px-3 py-1.5 rounded-full bg-primary/5 text-primary font-medium hover:bg-primary/15 transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="p-2.5 sm:p-3 border-t border-border bg-background flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && input.trim() && sendMessage(input.trim())}
                placeholder="Type a message..."
                className="flex-1 text-sm px-3 sm:px-3.5 py-2.5 rounded-xl bg-secondary text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring transition-shadow"
              />
              <button
                onClick={() => input.trim() && sendMessage(input.trim())}
                disabled={!input.trim()}
                className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shrink-0 disabled:opacity-40 hover:bg-primary/90 transition-colors"
              >
                <Send className="w-4 h-4 text-primary-foreground" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
