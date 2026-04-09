"use client";
import { useState, useEffect, useRef } from "react";

const GREETINGS = {
  en: "Hello! Welcome to SEC Someshwar College. I'm here to help you with questions about courses, admissions, fees, or anything else about our college. How can I assist you today?",
  hi: "नमस्ते! SEC Someshwar कॉलेज में आपका स्वागत है। कोर्सेज, एडमिशन, फीस या कॉलेज से जुड़े किसी भी सवाल के लिए मैं यहाँ हूँ। बताइए, कैसे मदद करूँ?",
  mr: "नमस्कार! SEC Someshwar कॉलेजमध्ये तुमचं स्वागत आहे. अभ्यासक्रम, प्रवेश, फी किंवा इतर कोणत्याही प्रश्नासाठी मी इथे आहे. कशी मदत करू?",
};

const CHIPS = {
  en: ["Courses offered", "Admission process", "Fees structure", "Contact details", "Facilities"],
  hi: ["उपलब्ध कोर्स", "एडमिशन प्रक्रिया", "फीस जानकारी", "संपर्क विवरण", "सुविधाएं"],
  mr: ["उपलब्ध कोर्सेस", "प्रवेश प्रक्रिया", "शुल्क माहिती", "संपर्क तपशील", "सुविधा"],
};

const PLACEHOLDERS = {
  en: "Type your question here...",
  hi: "अपना सवाल यहाँ लिखें...",
  mr: "तुमचा प्रश्न इथे लिहा...",
};

export default function ChatPage() {
  const [lang, setLang] = useState("en");
  const [messages, setMessages] = useState([]);
  const [history, setHistory] = useState([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    setMessages([{ role: "bot", text: GREETINGS["en"], time: getTime() }]);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  function getTime() {
    return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }

  async function sendMessage(text) {
    if (!text.trim()) return;
    const userMsg = { role: "user", text, time: getTime() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    const newHistory = [...history, { role: "user", content: text }];
    setHistory(newHistory);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newHistory }),
      });
      const data = await res.json();
      const reply = data.reply || "Sorry, no response received.";
      setHistory((prev) => [...prev, { role: "assistant", content: reply }]);
      setMessages((prev) => [...prev, { role: "bot", text: reply, time: getTime() }]);
    } catch (e) {
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "Sorry, something went wrong. Please try again.", time: getTime() },
      ]);
    } finally {
      setTyping(false);
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.chatWrap}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.avatar}>SC</div>
          <div>
            <div style={styles.headerName}>SEC Someshwar College</div>
            <div style={styles.headerStatus}>
              <span style={styles.dot} /> Online — College Assistant
            </div>
          </div>
          <div style={styles.langBtns}>
            {["en", "hi", "mr"].map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                style={{ ...styles.langBtn, ...(lang === l ? styles.langBtnActive : {}) }}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Messages */}
        <div style={styles.messages}>
          {messages.map((msg, i) => (
            <div key={i} style={{ ...styles.msgWrap, alignItems: msg.role === "user" ? "flex-end" : "flex-start" }}>
              <div style={msg.role === "user" ? styles.userBubble : styles.botBubble}>
                {msg.text}
              </div>
              <div style={styles.time}>{msg.time}</div>
            </div>
          ))}
          {typing && (
            <div style={{ alignSelf: "flex-start" }}>
              <div style={styles.botBubble}>
                <span style={styles.typingDots}>
                  <span>●</span><span>●</span><span>●</span>
                </span>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Quick chips */}
        <div style={styles.chips}>
          {CHIPS[lang].map((chip) => (
            <button key={chip} style={styles.chip} onClick={() => sendMessage(chip)}>
              {chip}
            </button>
          ))}
        </div>

        {/* Input */}
        <div style={styles.inputRow}>
          <input
            style={styles.input}
            value={input}
            placeholder={PLACEHOLDERS[lang]}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
          />
          <button style={styles.sendBtn} onClick={() => sendMessage(input)}>
            ➤
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", background: "#f0f4f8" },
  chatWrap: { width: "100%", maxWidth: "560px", height: "600px", display: "flex", flexDirection: "column", borderRadius: "16px", overflow: "hidden", boxShadow: "0 4px 24px rgba(0,0,0,0.12)", background: "#fff" },
  header: { background: "#1a3c6e", padding: "14px 18px", display: "flex", alignItems: "center", gap: "12px", flexShrink: 0 },
  avatar: { width: "40px", height: "40px", borderRadius: "50%", background: "#4a90d9", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px", fontWeight: "600", color: "#fff", flexShrink: 0 },
  headerName: { fontSize: "14px", fontWeight: "600", color: "#fff" },
  headerStatus: { fontSize: "12px", color: "#a8c4e8", display: "flex", alignItems: "center", gap: "5px", marginTop: "2px" },
  dot: { width: "7px", height: "7px", borderRadius: "50%", background: "#4ade80", display: "inline-block" },
  langBtns: { display: "flex", gap: "6px", marginLeft: "auto" },
  langBtn: { padding: "3px 9px", fontSize: "11px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.35)", color: "rgba(255,255,255,0.75)", background: "transparent", cursor: "pointer" },
  langBtnActive: { background: "rgba(255,255,255,0.25)", color: "#fff" },
  messages: { flex: 1, overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: "12px" },
  msgWrap: { display: "flex", flexDirection: "column", maxWidth: "80%" },
  botBubble: { background: "#f1f5f9", color: "#1e293b", padding: "10px 14px", borderRadius: "14px", borderBottomLeftRadius: "4px", fontSize: "14px", lineHeight: "1.6", alignSelf: "flex-start" },
  userBubble: { background: "#1a3c6e", color: "#fff", padding: "10px 14px", borderRadius: "14px", borderBottomRightRadius: "4px", fontSize: "14px", lineHeight: "1.6" },
  time: { fontSize: "11px", color: "#94a3b8", marginTop: "4px", padding: "0 4px" },
  typingDots: { display: "flex", gap: "4px", fontSize: "10px", color: "#64748b" },
  chips: { padding: "8px 16px", display: "flex", gap: "8px", flexWrap: "wrap", borderTop: "1px solid #e2e8f0", flexShrink: 0, background: "#fff" },
  chip: { padding: "5px 12px", border: "1px solid #cbd5e1", borderRadius: "20px", fontSize: "12px", cursor: "pointer", color: "#475569", background: "#fff" },
  inputRow: { display: "flex", gap: "8px", padding: "12px 16px", borderTop: "1px solid #e2e8f0", flexShrink: 0, alignItems: "center", background: "#fff" },
  input: { flex: 1, padding: "9px 14px", border: "1px solid #cbd5e1", borderRadius: "20px", fontSize: "14px", outline: "none", color: "#1e293b" },
  sendBtn: { width: "38px", height: "38px", borderRadius: "50%", background: "#1a3c6e", border: "none", cursor: "pointer", color: "#fff", fontSize: "16px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
};
