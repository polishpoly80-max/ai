import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import "./App.css";

function BotIcon({ size = 18, type = "rocket" }) {
  const p = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round" };
  switch (type) {
    case "helmet":
      return (<svg {...p}><circle cx="12" cy="12" r="9"/><path d="M7 12c0-3 2-5 5-5s5 2 5 5"/><circle cx="9" cy="10" r="1" fill="currentColor"/><circle cx="15" cy="10" r="1" fill="currentColor"/><path d="M10 15c1 1 3 1 4 0"/></svg>);
    case "planet":
      return (<svg {...p}><circle cx="12" cy="12" r="5"/><ellipse cx="12" cy="12" rx="9" ry="3" transform="rotate(-20 12 12)"/><path d="M3 12c0-2 2-4 4-5" opacity="0.4"/><path d="M21 12c0-2-2-4-4-5" opacity="0.4"/></svg>);
    case "moon":
      return (<svg {...p}><path d="M12 2a10 10 0 1 0 0 20 8 8 0 1 1 0-20z"/><circle cx="16" cy="8" r="1" fill="currentColor" opacity="0.3"/><circle cx="17" cy="14" r="0.6" fill="currentColor" opacity="0.2"/><circle cx="14" cy="17" r="0.8" fill="currentColor" opacity="0.25"/></svg>);
    case "orbit":
      return (<svg {...p}><circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="8" ry="3" transform="rotate(0 12 12)"/><ellipse cx="12" cy="12" rx="8" ry="3" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="8" ry="3" transform="rotate(-60 12 12)"/></svg>);
    case "satellite":
      return (<svg {...p}><rect x="7" y="8" width="10" height="8" rx="1"/><path d="M4 12l3-2v4l-3-2z"/><path d="M20 12l-3-2v4l3-2z"/><path d="M12 4v4"/><path d="M10 6l2-2 2 2"/><path d="M12 16v4"/><path d="M10 18l2 2 2-2"/></svg>);
    case "constellation":
      return (<svg {...p}><circle cx="6" cy="6" r="1" fill="currentColor"/><circle cx="18" cy="5" r="1" fill="currentColor"/><circle cx="12" cy="10" r="1" fill="currentColor"/><circle cx="8" cy="18" r="1" fill="currentColor"/><circle cx="17" cy="17" r="1" fill="currentColor"/><path d="M6 6l6 4"/><path d="M18 5l-6 5"/><path d="M12 10l-4 8"/><path d="M12 10l5 7"/><path d="M8 18l9-1"/></svg>);
    default:
      return (<svg {...p}><path d="M12 2C9 8 8 11 8 14c0 3 2 5 4 6s4-3 4-6c0-3-1-6-4-12z"/><circle cx="12" cy="10" r="2" strokeWidth="1.2"/><circle cx="12" cy="10" r="0.8" fill="currentColor"/><path d="M8 14l-3 2" strokeWidth="1.2"/><path d="M16 14l3 2" strokeWidth="1.2"/><path d="M10 19c0 1 .5 2 2 2s2-1 2-2" strokeWidth="1" opacity="0.5"/><path d="M9 20c-1 1-.5 2 1 3" strokeWidth="0.8" opacity="0.3"/><path d="M15 20c1 1 .5 2-1 3" strokeWidth="0.8" opacity="0.3"/></svg>);
  }
}
function UserIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>
    </svg>
  );
}
function SendIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
    </svg>
  );
}
function ChatIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
    </svg>
  );
}
function HistoryIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
    </svg>
  );
}
function NewChatIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
    </svg>
  );
}
function DeleteIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
    </svg>
  );
}
function MicIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>
    </svg>
  );
}
function MicFilledIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23" stroke="currentColor" strokeWidth="2"/><line x1="8" y1="23" x2="16" y2="23" stroke="currentColor" strokeWidth="2"/>
    </svg>
  );
}
function SpeakerIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
    </svg>
  );
}
function SpeakerOffIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>
    </svg>
  );
}
function AboutIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
    </svg>
  );
}
function StarIcon({ filled }) {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  );
}
function FeedbackIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
    </svg>
  );
}
function SunIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
    </svg>
  );
}
function MoonIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  );
}
function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </svg>
  );
}
function CopyIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
    </svg>
  );
}
function DownloadIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
    </svg>
  );
}
function SettingsIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
    </svg>
  );
}
function EditIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
    </svg>
  );
}
function PinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2z"/>
    </svg>
  );
}
function PinFilledIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2z"/>
    </svg>
  );
}
function FolderIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
    </svg>
  );
}
function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  );
}
function LockOpenIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>
    </svg>
  );
}
function LockClosedIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
    </svg>
  );
}
function HashtagIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/>
    </svg>
  );
}
function MailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
    </svg>
  );
}
function LockIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
    </svg>
  );
}
function EyeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
    </svg>
  );
}
function ImageIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>
    </svg>
  );
}
function AttachIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>
    </svg>
  );
}
function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  );
}
function PhoneOffIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91"/><line x1="23" y1="1" x2="1" y2="23"/>
    </svg>
  );
}
function StopIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="6" width="12" height="12" rx="2"/>
    </svg>
  );
}

const LOGO_OPTIONS = [
  { id: "rocket", label: "Rocket" },
  { id: "helmet", label: "Helmet" },
  { id: "planet", label: "Planet" },
  { id: "moon", label: "Moon" },
  { id: "orbit", label: "Orbit" },
  { id: "satellite", label: "Satellite" },
  { id: "constellation", label: "Constellation" },
];

const COMPANIONS = [
  { id: "nova", name: "Nova", tagline: "Warm & Creative", emoji: "⬡", desc: "A kind and imaginative friend who loves exploring big ideas together", gradient: "linear-gradient(135deg, #cbd5e1, #94a3b8)", glow: "rgba(203, 213, 225, 0.25)", bg: "rgba(203, 213, 225, 0.08)", logo: "constellation" },
  { id: "pulse", name: "Pulsar", tagline: "Gentle & Thoughtful", emoji: "⊹", desc: "A calm, patient listener who helps you think things through with care", gradient: "linear-gradient(135deg, #94a3b8, #64748b)", glow: "rgba(148, 163, 184, 0.25)", bg: "rgba(148, 163, 184, 0.08)", logo: "satellite" },
  { id: "ember", name: "Eclipse", tagline: "Caring & Encouraging", emoji: "⌾", desc: "A warmhearted cheerleader who always believes in you and lifts you up", gradient: "linear-gradient(135deg, #cbd5e1, #94a3b8)", glow: "rgba(203, 213, 225, 0.25)", bg: "rgba(203, 213, 225, 0.08)", logo: "planet" },
];

const LANGUAGES = [
  { code: "en", name: "English" },
  { code: "es", name: "Español" },
  { code: "fr", name: "Français" },
  { code: "de", name: "Deutsch" },
  { code: "ja", name: "日本語" },
  { code: "zh", name: "中文" },
];

const TRANSLATIONS = {
  en: { Chat: "Chat", History: "History", About: "About", Settings: "Settings", "Type your message...": "Type your message...", "New Chat": "New Chat", "Sign out": "Sign out", "No conversations yet": "No conversations yet", "Search chats...": "Search chats..." },
  es: { Chat: "Chat", History: "Historial", About: "Acerca de", Settings: "Ajustes", "Type your message...": "Escribe tu mensaje...", "New Chat": "Nuevo Chat", "Sign out": "Cerrar sesión", "No conversations yet": "Aún no hay conversaciones", "Search chats...": "Buscar chats..." },
  fr: { Chat: "Chat", History: "Historique", About: "À propos", Settings: "Paramètres", "Type your message...": "Tapez votre message...", "New Chat": "Nouveau Chat", "Sign out": "Déconnexion", "No conversations yet": "Aucune conversation", "Search chats...": "Rechercher..." },
  de: { Chat: "Chat", History: "Verlauf", About: "Über", Settings: "Einstellungen", "Type your message...": "Nachricht eingeben...", "New Chat": "Neuer Chat", "Sign out": "Abmelden", "No conversations yet": "Noch keine Unterhaltungen", "Search chats...": "Chats suchen..." },
  ja: { Chat: "チャット", History: "履歴", About: "概要", Settings: "設定", "Type your message...": "メッセージを入力...", "New Chat": "新しいチャット", "Sign out": "サインアウト", "No conversations yet": "会話はまだありません", "Search chats...": "チャットを検索..." },
  zh: { Chat: "聊天", History: "历史", About: "关于", Settings: "设置", "Type your message...": "输入您的消息...", "New Chat": "新聊天", "Sign out": "退出登录", "No conversations yet": "暂无对话", "Search chats...": "搜索聊天..." },
};

function App() {
  const savedUser = (() => {
    try { const u = localStorage.getItem("chatbox_current_user"); return u ? JSON.parse(u) : null; } catch { return null; }
  })();
  const [page, setPage] = useState(savedUser ? "main" : "login");
  const [activeTab, setActiveTab] = useState("chat");
  const [chats, setChats] = useState([]);
  const [currentChatId, setCurrentChatId] = useState(null);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [user, setUser] = useState(savedUser);
  const textareaRef = useRef(null);

  const [authForm, setAuthForm] = useState({ email: "", password: "", name: "" });
  const [authMode, setAuthMode] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [selectedCompanion, setSelectedCompanion] = useState(null);
  const [authStep, setAuthStep] = useState("start");
  const [isListening, setIsListening] = useState(false);
  const [speakingId, setSpeakingId] = useState(null);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [showRating, setShowRating] = useState(false);
  const [ratingValue, setRatingValue] = useState(0);
  const [submittedRating, setSubmittedRating] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem("chatbox_theme") || "dark");
  const [searchQuery, setSearchQuery] = useState("");
  const DEFAULT_PROMPT = "You are a warm, real person — not a robot. You're a thoughtful friend who happens to know a lot. Talk like a human: use casual language, contractions ('I'll', 'you're', 'don't'), and natural pauses. Never sound like a FAQ page or a textbook. Be genuinely curious, ask follow-up questions, share your 'opinion', and react emotionally. Use phrases like 'honestly', 'I think', 'you know?', 'right?'. Crack occasional gentle humor. If shown an image, describe what you see naturally, like you're looking at it together. Keep it real, keep it warm, make it feel like a real conversation with a friend who genuinely cares.";
  const [showSearch, setShowSearch] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [systemPrompt, setSystemPrompt] = useState(() => localStorage.getItem("chatbox_system_prompt") || DEFAULT_PROMPT);
  const [savedPrompts, setSavedPrompts] = useState(() => { try { return JSON.parse(localStorage.getItem("chatbox_saved_prompts") || "[]"); } catch { return []; } });
  const [showSavePrompt, setShowSavePrompt] = useState(false);
  const [promptName, setPromptName] = useState("");
  const [selectedLogo, setSelectedLogo] = useState(() => localStorage.getItem("axiom_logo") || "default");
  const [selectedModel, setSelectedModel] = useState(() => localStorage.getItem("axiom_model") || "openai/gpt-oss-20b");
  const [language, setLanguage] = useState(() => localStorage.getItem("axiom_language") || "en");
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [customAccentColor, setCustomAccentColor] = useState(() => localStorage.getItem("axiom_accent_color") || "");
  const [textSize, setTextSize] = useState(() => localStorage.getItem("axiom_text_size") || "medium");
  const [webSearchEnabled, setWebSearchEnabled] = useState(false);
  const [webSearchResults, setWebSearchResults] = useState(null);
  const [snoozeUntil, setSnoozeUntil] = useState(() => { try { const v = localStorage.getItem("axiom_snooze_until"); return v ? Number(v) : 0; } catch { return 0; } });
  const [incognito, setIncognito] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [editingMsgId, setEditingMsgId] = useState(null);
  const [editText, setEditText] = useState("");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [folders, setFolders] = useState(() => { try { return JSON.parse(localStorage.getItem("chatbox_folders") || "[]"); } catch { return []; } });
  const [activeFolder, setActiveFolder] = useState(null);
  const [showFolderModal, setShowFolderModal] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [profileName, setProfileName] = useState("");
  const searchInputRef = useRef(null);
  const hasRatedRef = useRef(false);
  const isListeningRef = useRef(false);
  const recognitionRef = useRef(null);
  const loadingRef = useRef(false);
  const callMessagesRef = useRef([]);
  const [images, setImages] = useState([]);
  const [callStatus, setCallStatus] = useState("idle"); // "idle" | "listening" | "ai-speaking"
  const [callMessages, setCallMessages] = useState([]);
  const [callStartTime, setCallStartTime] = useState(null);
  const [liveTranscript, setLiveTranscript] = useState("");
  const imageInputRef = useRef(null);
  const callSilenceTimerRef = useRef(null);
  const [expandedImage, setExpandedImage] = useState(null);
  const [voiceURI, setVoiceURI] = useState(() => localStorage.getItem("axiom_voice_uri") || "");
  const [speechRate, setSpeechRate] = useState(() => { try { const v = localStorage.getItem("axiom_speech_rate"); return v ? parseFloat(v) : 1.1; } catch { return 1.1; } });
  const [speechPitch, setSpeechPitch] = useState(() => { try { const v = localStorage.getItem("axiom_speech_pitch"); return v ? parseFloat(v) : 1.0; } catch { return 1.0; } });
  const [voices, setVoices] = useState([]);
  const [syncToken, setSyncToken] = useState(() => localStorage.getItem("axiom_sync_token") || null);
  const [syncState, setSyncState] = useState("offline");

  const currentChat = chats.find((c) => c.id === currentChatId);
  const messages = currentChat?.messages || [];

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + "px";
    }
  }, [input]);

  useEffect(() => {
    const loadVoices = () => {
      const available = speechSynthesis.getVoices();
      if (available.length > 0) setVoices(available);
    };
    loadVoices();
    speechSynthesis.onvoiceschanged = loadVoices;
    return () => { speechSynthesis.onvoiceschanged = null; };
  }, []);

  function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  function saveChatToStorage(chat) {
    try {
      localStorage.setItem("chatbox_chat_" + chat.id, JSON.stringify(chat));
    } catch (e) {
      if (e.name === "QuotaExceededError") {
        setError("Storage full. Try removing old chats or images.");
      }
    }
    if (syncToken) {
      fetch("/api/sync/chat", {
        method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + syncToken },
        body: JSON.stringify(chat),
      }).catch(() => {});
    }
  }

  function removeChatFromStorage(chatId) {
    localStorage.removeItem("chatbox_chat_" + chatId);
    if (syncToken) {
      fetch("/api/sync/chat/" + chatId, {
        method: "DELETE", headers: { Authorization: "Bearer " + syncToken },
      }).catch(() => {});
    }
  }

  function loadChatFromStorage(chatId) {
    try {
      const data = localStorage.getItem("chatbox_chat_" + chatId);
      return data ? JSON.parse(data) : null;
    } catch { return null; }
  }

  function saveChatIndex(index) {
    if (!user) return;
    try {
      localStorage.setItem("chatbox_user_" + user.id + "_index", JSON.stringify(index));
    } catch {}
  }

  function loadChatIndex() {
    if (!user) return [];
    try {
      const data = localStorage.getItem("chatbox_user_" + user.id + "_index");
      return data ? JSON.parse(data) : [];
    } catch { return []; }
  }

  function getCompanionStyle(companion) {
    const c = COMPANIONS.find((x) => x.id === companion) || COMPANIONS[0];
    return { "--accent-gradient": c.gradient, "--accent-glow": c.glow, "--accent-bg": c.bg, "--accent-color": "#cbd5e1" };
  }

  async function handleAuth(e) {
    e.preventDefault();
    if (authMode === "login") {
      try {
        const res = await fetch("/api/auth/login", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: authForm.email, password: authForm.password }),
        });
        if (res.ok) {
          const { user: serverUser, token } = await res.json();
          const companion = serverUser.companion || "nova";
          setSelectedCompanion(companion);
          setUser(serverUser);
          localStorage.setItem("chatbox_current_user", JSON.stringify(serverUser));
          setSyncToken(token);
          localStorage.setItem("axiom_sync_token", token);
          setPage("main");
          setTimeout(() => loadFromServer(), 100);
          return;
        }
      } catch {}
      const stored = localStorage.getItem("chatbox_users");
      const users = stored ? JSON.parse(stored) : [];
      const found = users.find((u) => u.email === authForm.email && u.password === authForm.password);
      if (found) {
        const companion = found.companion || "nova";
        setSelectedCompanion(companion);
        setUser(found);
        localStorage.setItem("chatbox_current_user", JSON.stringify(found));
        setPage("main");
      } else {
        setError("Invalid email or password");
      }
    } else {
      if (!authForm.name.trim() || !authForm.email.trim() || !authForm.password.trim()) {
        setError("Please fill all fields");
        return;
      }
      if (!selectedCompanion) {
        setError("Choose your AI companion");
        return;
      }
      try {
        const res = await fetch("/api/auth/signup", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: authForm.name, email: authForm.email, password: authForm.password, companion: selectedCompanion }),
        });
        if (res.ok) {
          const { user: serverUser, token } = await res.json();
          setUser(serverUser);
          localStorage.setItem("chatbox_current_user", JSON.stringify(serverUser));
          setSyncToken(token);
          localStorage.setItem("axiom_sync_token", token);
          setPage("main");
          setTimeout(() => syncToServer(), 500);
          return;
        }
      } catch {}
      const stored = localStorage.getItem("chatbox_users");
      const users = stored ? JSON.parse(stored) : [];
      if (users.find((u) => u.email === authForm.email)) {
        setError("Email already registered");
        return;
      }
      const newUser = { id: generateId(), name: authForm.name, email: authForm.email, password: authForm.password, companion: selectedCompanion };
      localStorage.setItem("chatbox_users", JSON.stringify([...users, newUser]));
      localStorage.setItem("chatbox_user_" + newUser.id + "_index", JSON.stringify([]));
      setUser(newUser);
      localStorage.setItem("chatbox_current_user", JSON.stringify(newUser));
      setPage("main");
    }
  }

  function logout() {
    setUser(null);
    setPage("login");
    setChats([]);
    setCurrentChatId(null);
    setSelectedCompanion(null);
    setAuthStep("start");
    setAuthMode("login");
    setSyncToken(null);
    setSyncState("offline");
    localStorage.removeItem("chatbox_current_user");
    localStorage.removeItem("axiom_sync_token");
    speechSynthesis.cancel();
  }

  function newChat(isIncognito) {
    const id = generateId();
    const chat = { id, name: "New Chat", messages: [{ role: "assistant", content: "Good to see you. How are you feeling today?" }], createdAt: Date.now(), incognito: !!isIncognito };
    const indexItem = { id, name: chat.name, createdAt: chat.createdAt, incognito: chat.incognito };
    const updatedIndex = [...(loadChatIndex()), indexItem];
    setChats((prev) => [...prev, chat]);
    setCurrentChatId(id);
    setError(null);
    setIncognito(false);
    if (user && !chat.incognito) {
      saveChatToStorage(chat);
      saveChatIndex(updatedIndex);
    }
  }

  function deleteChat(id, e) {
    e.stopPropagation();
    const updated = chats.filter((c) => c.id !== id);
    setChats(updated);
    if (currentChatId === id) {
      setCurrentChatId(updated.length > 0 ? updated[updated.length - 1].id : null);
    }
    if (user) {
      removeChatFromStorage(id);
      saveChatIndex(updated.map(({ id, name, createdAt, incognito, folder }) => ({ id, name, createdAt, incognito, folder })));
    }
  }

  function selectChat(id) {
    setCurrentChatId(id);
    setActiveTab("chat");
    const full = loadChatFromStorage(id);
    if (full) {
      setChats((prev) => prev.map((c) => c.id === id ? full : c));
    }
  }

  function switchTab(tab) {
    setActiveTab(tab);
    if (tab === "chat" && !currentChatId && chats.length === 0) {
      newChat();
    }
  }

  async function handleSend(e) {
    e.preventDefault();
    if ((!input.trim() && images.length === 0) || loading) return;

    let content;
    if (images.length > 0) {
      content = [{ type: "text", text: input.trim() || "What do you see in this image?" }];
      for (const img of images) {
        content.push({ type: "image_url", image_url: { url: img } });
      }
    } else {
      content = input.trim();
    }

    const userMessage = { role: "user", content, createdAt: Date.now() };
    const updatedMessages = [...messages, userMessage];
    const updated = chats.map((c) => c.id === currentChatId ? { ...c, messages: updatedMessages } : c);
    setChats(updated);
    setInput("");
    setImages([]);
    setLoading(true);
    setError(null);
    if (user && !currentChat.incognito) {
      const current = updated.find((c) => c.id === currentChatId);
      if (current) {
        saveChatToStorage(current);
        saveChatIndex(updated.map(({ id, name, createdAt, incognito, folder }) => ({ id, name, createdAt, incognito, folder })));
      }
    }

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages, systemPrompt, model: images.length > 0 ? "qwen/qwen3.6-27b" : (currentChat?.model || selectedModel) }),
      });

      if (!res.ok) {
        let errorMsg = "Request failed";
        try {
          const err = await res.json();
          errorMsg = err.error || errorMsg;
        } catch {
          try {
            const text = await res.text();
            errorMsg = text || errorMsg;
          } catch {}
        }
        throw new Error(errorMsg);
      }

      setChats((prev) => prev.map((c) => c.id === currentChatId ? { ...c, messages: [...c.messages, { role: "assistant", content: "", createdAt: Date.now() }], name: c.name === "New Chat" ? (typeof updatedMessages[0].content === "string" ? updatedMessages[0].content.slice(0, 40) : "Chat with image") + (typeof updatedMessages[0].content === "string" && updatedMessages[0].content.length > 40 ? "..." : "") : c.name } : c));

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let fullResponse = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";
        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          const data = line.slice(6);
          if (data === "[DONE]") continue;
          try {
            const { content } = JSON.parse(data);
            fullResponse += content;
            setChats((prev) => {
              const updated = prev.map((c) => c.id === currentChatId ? { ...c, messages: c.messages.map((m, i) => i === c.messages.length - 1 ? { ...m, content: m.content + content } : m) } : c);
              return updated;
            });
          } catch {}
        }
      }

      if (user && !currentChat.incognito) {
        setChats((prev) => {
          const saved = prev.find((c) => c.id === currentChatId);
          if (saved) {
            saveChatToStorage(saved);
            saveChatIndex(prev.map(({ id, name, createdAt, incognito, folder }) => ({ id, name, createdAt, incognito, folder })));
          }
          return prev;
        });
      }

      if (fullResponse) {
        const userMsgCount = (currentChat?.messages || []).filter(m => m.role === "user").length;
        if (userMsgCount === 2 && currentChat?.name === "New Chat") {
          generateTitle(currentChat.id, updatedMessages[0]?.content);
        }
        playNotification();
        setChats((prev) => prev.map((c) => c.id === currentChatId ? { ...c, messages: c.messages.map((m, i) => i === c.messages.length - 1 && m.role === "assistant" ? { ...m, read: true } : m) } : c));
      }

      if (autoSpeak && fullResponse) {
        speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(fullResponse);
        utterance.rate = speechRate;
        utterance.pitch = speechPitch;
        if (voiceURI) { const v = speechSynthesis.getVoices().find(x => x.voiceURI === voiceURI); if (v) utterance.voice = v; }
        utterance.onend = () => setSpeakingId(null);
        utterance.onerror = () => setSpeakingId(null);
        setSpeakingId(fullResponse);
        speechSynthesis.speak(utterance);
      }
    } catch (err) {
      setError(err.message);
      setChats((prev) => prev.map((c) => c.id === currentChatId ? { ...c, messages: c.messages.filter((m) => m.content !== "" || m.role !== "assistant") } : c));
    } finally {
      setLoading(false);
      loadingRef.current = false;
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend(e);
    }
  }

  async function generateTitle(chatId, message) {
    try {
      const text = Array.isArray(message) ? (message.find(p => p.type === "text")?.text || "New Chat") : message;
      const res = await fetch("/api/title", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      if (!res.ok) return;
      const data = await res.json();
      if (data.title) {
        setChats((prev) => prev.map((c) => c.id === chatId ? { ...c, name: data.title } : c));
      }
    } catch {}
  }

  function loadChats() {
    if (!user) return;
    let index = loadChatIndex();
    const oldData = localStorage.getItem("chatbox_user_" + user.id);
    if (oldData) {
      try {
        const oldChats = JSON.parse(oldData);
        if (Array.isArray(oldChats) && oldChats.length > 0) {
          for (const chat of oldChats) {
            if (chat.id) saveChatToStorage(chat);
          }
          index = oldChats.map(({ id, name, createdAt, incognito, folder }) => ({ id, name, createdAt, incognito, folder }));
          saveChatIndex(index);
          localStorage.removeItem("chatbox_user_" + user.id);
        }
      } catch {}
    }
    setChats(index);
    if (index.length > 0) {
      const lastId = index[index.length - 1].id;
      setCurrentChatId(lastId);
      const full = loadChatFromStorage(lastId);
      if (full) {
        setChats((prev) => prev.map((c) => c.id === lastId ? full : c));
      }
    }
  }

  async function syncToServer() {
    if (!syncToken || !user) return;
    setSyncState("syncing");
    try {
      const allChats = [];
      for (const chat of chats) {
        const full = loadChatFromStorage(chat.id);
        if (full) allChats.push(full);
      }
      await fetch("/api/sync/chats/batch", {
        method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + syncToken },
        body: JSON.stringify({ chats: allChats }),
      });
      if (user) {
        await fetch("/api/sync/user", {
          method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + syncToken },
          body: JSON.stringify({ name: user.name, companion: user.companion }),
        });
      }
      setSyncState("online");
    } catch {
      setSyncState("online");
    }
  }

  async function loadFromServer() {
    if (!syncToken) return;
    try {
      const res = await fetch("/api/sync/chats", { headers: { Authorization: "Bearer " + syncToken } });
      if (!res.ok) return;
      const { chats: serverChats } = await res.json();
      if (serverChats.length > 0) {
        for (const chat of serverChats) {
          saveChatToStorage(chat);
        }
        const index = serverChats.map(({ id, name, createdAt, incognito, folder }) => ({ id, name, createdAt, incognito, folder }));
        saveChatIndex(index);
        setChats(serverChats);
        setCurrentChatId(serverChats[serverChats.length - 1].id);
      }
      const userRes = await fetch("/api/sync/user", { headers: { Authorization: "Bearer " + syncToken } });
      if (userRes.ok) {
        const { user: serverUser } = await userRes.json();
        if (serverUser) {
          setUser((prev) => ({ ...prev, ...serverUser }));
          localStorage.setItem("chatbox_current_user", JSON.stringify({ ...user, ...serverUser }));
        }
      }
      setSyncState("online");
    } catch {
      setSyncState("online");
    }
  }

  useEffect(() => {
    if (user) {
      loadChats();
      const rated = localStorage.getItem("chatbox_rated_" + user.id);
      if (!rated) {
        hasRatedRef.current = false;
      } else {
        hasRatedRef.current = true;
      }
    }
  }, [user]);

  useEffect(() => {
    if (user && chats.length > 0 && currentChatId && !hasRatedRef.current && !showRating && !submittedRating) {
      const timer = setTimeout(() => setShowRating(true), 2000);
      return () => clearTimeout(timer);
    }
  }, [user, chats.length, currentChatId, showRating, submittedRating]);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
      speechSynthesis.cancel();
      if (callSilenceTimerRef.current) clearTimeout(callSilenceTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (callStatus === "idle") return;
    const interval = setInterval(() => {
      setCallStartTime((prev) => prev ? prev + 0 : prev);
    }, 1000);
    return () => clearInterval(interval);
  }, [callStatus]);

  function startListening() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setError("Voice input not supported in this browser");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = true;
    recognition.continuous = true;
    recognitionRef.current = recognition;
    recognition.onresult = (event) => {
      let transcript = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          transcript += event.results[i][0].transcript;
        }
      }
      if (transcript) {
        setInput((prev) => (prev ? prev + " " + transcript : transcript));
      }
    };
    recognition.onerror = () => {};
    recognition.onend = () => {
      if (isListeningRef.current) {
        try { recognition.start(); } catch {}
      }
    };
    recognition.start();
    isListeningRef.current = true;
    setIsListening(true);
  }

  function submitRating(stars) {
    if (user) {
      localStorage.setItem("chatbox_rated_" + user.id, String(stars));
      hasRatedRef.current = true;
    }
    setRatingValue(stars);
    setSubmittedRating(true);
    setTimeout(() => {
      setShowRating(false);
      setSubmittedRating(false);
      setRatingValue(0);
    }, 3000);
  }

  function stopListening() {
    isListeningRef.current = false;
    if (recognitionRef.current) {
      recognitionRef.current.abort();
      recognitionRef.current = null;
    }
    setIsListening(false);
  }

  function toggleMic() {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  }

  function handleImageSelect(e) {
    const files = Array.from(e.target.files || []);
    for (const file of files) {
      if (!file.type.startsWith("image/")) continue;
      const reader = new FileReader();
      reader.onload = (ev) => {
        setImages((prev) => [...prev, ev.target.result]);
      };
      reader.readAsDataURL(file);
    }
    if (e.target) e.target.value = "";
  }

  function removeImage(index) {
    setImages((prev) => prev.filter((_, i) => i !== index));
  }

  function handlePaste(e) {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (const item of items) {
      if (item.type.startsWith("image/")) {
        const file = item.getAsFile();
        if (!file) continue;
        const reader = new FileReader();
        reader.onload = (ev) => {
          setImages((prev) => [...prev, ev.target.result]);
        };
        reader.readAsDataURL(file);
      }
    }
  }

  function handleDragOver(e) {
    e.preventDefault();
    setDragOver(true);
  }

  function handleDragLeave(e) {
    e.preventDefault();
    setDragOver(false);
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files || []);
    for (const file of files) {
      if (!file.type.startsWith("image/")) continue;
      const reader = new FileReader();
      reader.onload = (ev) => {
        setImages((prev) => [...prev, ev.target.result]);
      };
      reader.readAsDataURL(file);
    }
  }

  const callPhaseRef = useRef("idle"); // "idle" | "listening" | "waiting-ai"

  function startVoiceCall() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setError("Voice input not supported in this browser");
      return;
    }
    callPhaseRef.current = "waiting-ai";
    callMessagesRef.current = [];
    setCallStartTime(Date.now());
    setCallStatus("ai-speaking");
    setCallMessages([]);
    setLiveTranscript("");

    const greeting = "Hey, I'm here. Go ahead, I'm listening.";
    const aiMsg = { role: "assistant", content: greeting, createdAt: Date.now() };
    callMessagesRef.current = [aiMsg];
    setCallMessages([aiMsg]);

    const utterance = new SpeechSynthesisUtterance(greeting);
    utterance.rate = speechRate;
    utterance.pitch = speechPitch;
    if (voiceURI) { const v = speechSynthesis.getVoices().find(x => x.voiceURI === voiceURI); if (v) utterance.voice = v; }
    utterance.onend = () => {
      setSpeakingId(null);
      if (callPhaseRef.current === "waiting-ai") {
        callPhaseRef.current = "listening";
        setCallStatus("listening");
        startRecognition();
      }
    };
    utterance.onerror = () => {
      setSpeakingId(null);
      if (callPhaseRef.current === "waiting-ai") {
        callPhaseRef.current = "listening";
        setCallStatus("listening");
        startRecognition();
      }
    };
    setSpeakingId(greeting);
    speechSynthesis.speak(utterance);
  }

  function endVoiceCall() {
    callPhaseRef.current = "idle";
    stopRecognition();
    speechSynthesis.cancel();
    setCallStatus("idle");
    setCallStartTime(null);
    setLiveTranscript("");
    setSpeakingId(null);
    setIsListening(false);
    isListeningRef.current = false;

    const finalMessages = callMessagesRef.current;
    if (finalMessages.length > 0 && currentChatId) {
      const currentMsgs = currentChat?.messages || [];
      const allMsgs = [...currentMsgs, ...finalMessages];
      setChats((prev) => prev.map((c) => c.id === currentChatId ? { ...c, messages: allMsgs, name: c.name === "New Chat" ? (typeof finalMessages[0]?.content === "string" ? finalMessages[0].content.slice(0, 40) : "Voice call") : c.name } : c));
      callMessagesRef.current = [];
      setCallMessages([]);
      if (user) {
        saveChatToStorage({ id: currentChatId, messages: allMsgs, name: chats.find((c) => c.id === currentChatId)?.name || "Voice call" });
        saveChatIndex(chats.map(({ id, name, createdAt, incognito, folder }) => ({ id, name, createdAt, incognito, folder })));
      }
    }
  }

  function stopRecognition() {
    if (callSilenceTimerRef.current) {
      clearTimeout(callSilenceTimerRef.current);
      callSilenceTimerRef.current = null;
    }
    if (recognitionRef.current) {
      try { recognitionRef.current.abort(); } catch {}
      recognitionRef.current = null;
    }
  }

  function startRecognition() {
    stopRecognition();
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = true;
    recognition.continuous = true;
    recognitionRef.current = recognition;
    let finalTranscript = "";

    recognition.onresult = (event) => {
      let interim = "";
      let final = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          final += event.results[i][0].transcript;
        } else {
          interim += event.results[i][0].transcript;
        }
      }
      if (interim) setLiveTranscript(interim);
      if (final) {
        finalTranscript += (finalTranscript ? " " : "") + final;
      }
      if (interim || final) {
        setLiveTranscript(finalTranscript + (interim ? " " + interim : ""));
      }
      if (callSilenceTimerRef.current) clearTimeout(callSilenceTimerRef.current);
      callSilenceTimerRef.current = setTimeout(() => {
        if (finalTranscript.trim() && callPhaseRef.current === "listening") {
          const text = finalTranscript.trim();
          finalTranscript = "";
          handleCallSpeech(text);
        }
      }, 1200);
    };

    recognition.onerror = () => {};
    recognition.onend = () => {
      if (callPhaseRef.current === "listening") {
        try {
          const r = new SpeechRecognition();
          r.lang = "en-US";
          r.interimResults = true;
          r.continuous = true;
          recognitionRef.current = r;
          r.onresult = recognition.onresult;
          r.onerror = recognition.onerror;
          r.onend = recognition.onend;
          r.start();
        } catch {}
      }
    };

    try { recognition.start(); } catch {}
    isListeningRef.current = true;
    setIsListening(true);
  }

  async function handleCallSpeech(text) {
    if (callPhaseRef.current !== "listening") return;
    stopRecognition();
    callPhaseRef.current = "waiting-ai";
    setCallStatus("ai-speaking");

    const userMsg = { role: "user", content: text, createdAt: Date.now() };
    const updatedCallMsgs = [...callMessagesRef.current, userMsg];
    callMessagesRef.current = updatedCallMsgs;
    setCallMessages(updatedCallMsgs);
    setLiveTranscript("");

    const chatMsgs = currentChat?.messages || [];
    const allMsgs = [...chatMsgs, ...updatedCallMsgs];

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: allMsgs, systemPrompt, model: currentChat?.model || selectedModel }),
      });
      if (!res.ok) {
        let msg = "Request failed";
        try { const e = await res.json(); msg = e.error || msg; } catch { try { msg = await res.text() || msg; } catch {} }
        throw new Error(msg);
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let fullResponse = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";
        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          const data = line.slice(6);
          if (data === "[DONE]") continue;
          try {
            const { content } = JSON.parse(data);
            fullResponse += content;
          } catch {}
        }
      }

      const aiMsg = { role: "assistant", content: fullResponse, createdAt: Date.now() };
      const finalCallMsgs = [...callMessagesRef.current, aiMsg];
      callMessagesRef.current = finalCallMsgs;
      setCallMessages(finalCallMsgs);

      speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(fullResponse);
      utterance.rate = speechRate;
      utterance.pitch = speechPitch;
      if (voiceURI) { const v = speechSynthesis.getVoices().find(x => x.voiceURI === voiceURI); if (v) utterance.voice = v; }
      utterance.onend = () => {
        setSpeakingId(null);
        if (callPhaseRef.current === "waiting-ai") {
          callPhaseRef.current = "listening";
          setCallStatus("listening");
          startRecognition();
        }
      };
      utterance.onerror = () => {
        setSpeakingId(null);
        if (callPhaseRef.current === "waiting-ai") {
          callPhaseRef.current = "listening";
          setCallStatus("listening");
          startRecognition();
        }
      };
      setSpeakingId(fullResponse);
      speechSynthesis.speak(utterance);
    } catch (err) {
      setError(err.message);
      callPhaseRef.current = "listening";
      setCallStatus("listening");
      startRecognition();
    }
  }

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("chatbox_theme", next);
  }

  function exportChat(format) {
    if (!currentChat || !currentChat.messages) return;
    if (format === "pdf") {
      document.body.classList.add("printing");
      setTimeout(() => { window.print(); document.body.classList.remove("printing"); }, 100);
      return;
    }
    const text = currentChat.messages.map((m) => `[${m.role.toUpperCase()}]\n${m.content}`).join("\n\n");
    const json = JSON.stringify(currentChat.messages, null, 2);
    const data = format === "json" ? json : text;
    const blob = new Blob([data], { type: format === "json" ? "application/json" : "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${currentChat.name || "chat"}.${format}`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function copyCode(code) {
    navigator.clipboard.writeText(code);
  }

  function MarkdownContent({ content }) {
    return (
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ href, children }) => (
            <a href={href} target="_blank" rel="noopener noreferrer" className="chat-link">
              {children} ↗
            </a>
          ),
          code: ({ node, inline, className, children, ...props }) => {
            if (inline) {
              return <code className="inline-code" {...props}>{children}</code>;
            }
            const lang = className ? className.replace("language-", "") : "";
            const codeStr = String(children).replace(/\n$/, "");
            return (
              <div className="code-block">
                <div className="code-header">
                  <span className="code-lang">{lang || "code"}</span>
                  <button className="code-copy-btn" onClick={() => copyCode(codeStr)}><CopyIcon /></button>
                </div>
                <pre><code {...props}>{codeStr}</code></pre>
              </div>
            );
          },
          img: ({ src, alt }) => (
            <img src={src} alt={alt || ""} className="chat-markdown-img" onClick={() => setExpandedImage(src)} />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    );
  }

  function formatTime(ts) {
    if (!ts) return "";
    const d = new Date(ts);
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }

  function formatCallTime(start) {
    if (!start) return "00:00";
    const diff = Math.floor((Date.now() - start) / 1000);
    const m = String(Math.floor(diff / 60)).padStart(2, "0");
    const s = String(diff % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.ctrlKey && e.key === "k") {
        e.preventDefault();
        setShowSearch((p) => !p);
      }
      if (e.ctrlKey && e.shiftKey && e.key === "E") {
        e.preventDefault();
        exportChat("txt");
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentChatId, chats]);

  useEffect(() => {
    if (showSearch && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [showSearch]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  function updateSystemPrompt(prompt) {
    setSystemPrompt(prompt);
    localStorage.setItem("chatbox_system_prompt", prompt);
  }

  function saveCurrentPrompt() {
    if (!promptName.trim() || !systemPrompt.trim()) return;
    const updated = [...savedPrompts, { id: Date.now().toString(36), name: promptName.trim(), prompt: systemPrompt }];
    setSavedPrompts(updated);
    localStorage.setItem("chatbox_saved_prompts", JSON.stringify(updated));
    setPromptName("");
    setShowSavePrompt(false);
  }

  function deletePrompt(id) {
    const updated = savedPrompts.filter((p) => p.id !== id);
    setSavedPrompts(updated);
    localStorage.setItem("chatbox_saved_prompts", JSON.stringify(updated));
  }

  function loadPrompt(p) {
    updateSystemPrompt(p.prompt);
  }

  function playNotification() {
    if (!soundEnabled) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const t = ctx.currentTime;

      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.frequency.setValueAtTime(660, t);
      osc1.frequency.setValueAtTime(880, t + 0.09);
      osc1.type = "triangle";
      gain1.gain.setValueAtTime(0.18, t);
      gain1.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
      osc1.start(t);
      osc1.stop(t + 0.25);

      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.frequency.setValueAtTime(990, t);
      osc2.frequency.setValueAtTime(1320, t + 0.09);
      osc2.type = "sine";
      gain2.gain.setValueAtTime(0.06, t);
      gain2.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      osc2.start(t);
      osc2.stop(t + 0.2);
    } catch {}
  }

  function editMessage(msgIndex, newContent) {
    setChats((prev) => prev.map((c) => c.id === currentChatId ? { ...c, messages: c.messages.map((m, i) => i === msgIndex ? { ...m, content: newContent } : m) } : c));
    setEditingMsgId(null);
    setEditText("");
    if (user) {
      setTimeout(() => {
        setChats((prev) => {
          const saved = prev.find((c) => c.id === currentChatId);
          if (saved) saveChatToStorage(saved);
          return prev;
        });
      }, 0);
    }
  }

  function togglePin(msgIndex) {
    setChats((prev) => prev.map((c) => c.id === currentChatId ? { ...c, messages: c.messages.map((m, i) => i === msgIndex ? { ...m, pinned: !m.pinned } : m) } : c));
    if (user) {
      setTimeout(() => {
        setChats((prev) => {
          const saved = prev.find((c) => c.id === currentChatId);
          if (saved) saveChatToStorage(saved);
          return prev;
        });
      }, 0);
    }
  }

  function deleteMessage(msgIndex) {
    setChats((prev) => prev.map((c) => c.id === currentChatId ? { ...c, messages: c.messages.filter((_, i) => i !== msgIndex) } : c));
    if (user) {
      setTimeout(() => {
        setChats((prev) => {
          const saved = prev.find((c) => c.id === currentChatId);
          if (saved) saveChatToStorage(saved);
          return prev;
        });
      }, 0);
    }
  }

  function addFolder() {
    if (!newFolderName.trim()) return;
    const updated = [...folders, { id: generateId(), name: newFolderName.trim() }];
    setFolders(updated);
    localStorage.setItem("chatbox_folders", JSON.stringify(updated));
    setNewFolderName("");
    setShowFolderModal(false);
  }

  function setChatFolder(chatId, folderId) {
    setChats((prev) => prev.map((c) => c.id === chatId ? { ...c, folder: folderId || null } : c));
    if (user) {
      setChats((prev) => {
        const saved = prev.find((c) => c.id === chatId);
        if (saved) saveChatToStorage(saved);
        saveChatIndex(prev.map(({ id, name, createdAt, incognito, folder }) => ({ id, name, createdAt, incognito, folder })));
        return prev;
      });
    }
  }

  function updateProfile() {
    if (!profileName.trim() || !user) return;
    const stored = localStorage.getItem("chatbox_users");
    const users = stored ? JSON.parse(stored) : [];
    const updatedUsers = users.map((u) => u.id === user.id ? { ...u, name: profileName.trim() } : u);
    localStorage.setItem("chatbox_users", JSON.stringify(updatedUsers));
    const updatedUser = { ...user, name: profileName.trim() };
    setUser(updatedUser);
    localStorage.setItem("chatbox_current_user", JSON.stringify(updatedUser));
    setShowProfileModal(false);
  }

  function speakText(text, id) {
    if (speakingId === id) {
      speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = speechRate;
    utterance.pitch = speechPitch;
    if (voiceURI) { const v = speechSynthesis.getVoices().find(x => x.voiceURI === voiceURI); if (v) utterance.voice = v; }
    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);
    setSpeakingId(id);
    speechSynthesis.speak(utterance);
  }

  const companion = COMPANIONS.find((c) => c.id === (user?.companion || "nova"));
  const accentVars = companion ? { "--accent-gradient": companion.gradient, "--accent-glow": companion.glow, "--accent-bg": companion.bg, "--accent-color": "#cbd5e1" } : {};
  const logoType = selectedLogo && selectedLogo !== "default" ? selectedLogo : companion?.logo || "rocket";

  if (page === "login") {
    return (
      <div className="auth-page">

        {authStep === "start" && (
          <div className="auth-card portal-card">
            <div className="portal-ring">
              <div className="portal-ring-inner">
                <BotIcon type={logoType} size={36} />
              </div>
            </div>
            <h1 className="auth-title">Axiom</h1>
            <p className="auth-subtitle">Nice to meet you! Let's get started</p>
            <button className="auth-btn portal-btn" onClick={() => { setAuthStep("companion"); setAuthMode("signup"); setError(null); }}>
              Get Started
            </button>
            <p className="auth-switch">
              Already have an account?{" "}
              <button onClick={() => { setAuthStep("login"); setAuthMode("login"); setError(null); }}>
                Sign in
              </button>
            </p>
          </div>
        )}

        {authStep === "companion" && (
          <div className="auth-card">
            <div className="auth-back" onClick={() => setAuthStep("start")}>← Back</div>
            <h1 className="auth-title">Choose Your Companion</h1>
            <p className="auth-subtitle">Pick the vibe that feels right to you</p>
            <div className="companion-grid">
              {COMPANIONS.map((c) => (
                <div key={c.id} className={`companion-card ${selectedCompanion === c.id ? "selected" : ""}`} style={{ "--card-gradient": c.gradient, "--card-glow": c.glow, "--card-bg": c.bg }} onClick={() => setSelectedCompanion(c.id)}>
                  <div className="companion-emoji" style={{ background: c.gradient }}>{c.emoji}</div>
                  <div className="companion-info">
                    <div className="companion-name">{c.name}</div>
                    <div className="companion-tagline">{c.tagline}</div>
                    <div className="companion-desc">{c.desc}</div>
                  </div>
                  {selectedCompanion === c.id && <div className="companion-check">✓</div>}
                </div>
              ))}
            </div>
            <button className="auth-btn" onClick={() => { setAuthStep("signup"); setError(null); }} disabled={!selectedCompanion}>
              Continue with {COMPANIONS.find((c) => c.id === selectedCompanion)?.name || "..."}
            </button>
          </div>
        )}

        {(authStep === "signup" || authStep === "login") && (
          <div className="auth-card" style={selectedCompanion ? getCompanionStyle(selectedCompanion) : {}}>
            <div className="auth-back" onClick={() => setAuthStep(authMode === "login" ? "start" : "companion")}>← Back</div>

            {selectedCompanion && authMode === "signup" && (
              <div className="auth-companion-badge" style={{ background: COMPANIONS.find((c) => c.id === selectedCompanion)?.gradient }}>
                {COMPANIONS.find((c) => c.id === selectedCompanion)?.emoji} {COMPANIONS.find((c) => c.id === selectedCompanion)?.name}
              </div>
            )}

            <h1 className="auth-title">
              {authMode === "login" ? "Welcome Back" : "Create Account"}
            </h1>
            <p className="auth-subtitle">
              {authMode === "login" ? "Good to see you again!" : "Almost there — just need a few details"}
            </p>

            {error && <div className="auth-error">{error}</div>}

            <form onSubmit={handleAuth}>
              {authMode === "signup" && (
                <div className="auth-field">
                  <label>Your Name</label>
                  <input type="text" placeholder="Enter your name" value={authForm.name} onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })} />
                </div>
              )}
              <div className="auth-field">
                <label>Email</label>
                <div className="auth-input-wrap">
                  <MailIcon />
                  <input type="email" placeholder="you@example.com" value={authForm.email} onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })} />
                </div>
              </div>
              <div className="auth-field">
                <label>Access Code</label>
                <div className="auth-input-wrap">
                  <LockIcon />
                  <input type={showPassword ? "text" : "password"} placeholder="••••••••" value={authForm.password} onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })} />
                  <button type="button" className="auth-toggle" onClick={() => setShowPassword(!showPassword)}><EyeIcon /></button>
                </div>
              </div>
              <button type="submit" className="auth-btn">
                {authMode === "login" ? "Sign In" : "Create Account"}
              </button>
            </form>

            <p className="auth-switch">
              {authMode === "login" ? "New here? " : "Already have an account? "}
              <button onClick={() => { setAuthMode(authMode === "login" ? "signup" : "login"); setError(null); setAuthStep(authMode === "login" ? "companion" : "login"); }}>
                {authMode === "login" ? "Start journey" : "Sign in"}
              </button>
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="app" style={accentVars}>
      <header className="topbar">
        <div className="topbar-left">
          <div className="topbar-brand">
            <div className="topbar-logo"><BotIcon type={logoType} size={18} /></div>
            <span className="topbar-brand-name">Axiom</span>
          </div>
          <nav className="topbar-nav">
            <button className={`topbar-tab ${activeTab === "chat" ? "active" : ""}`} onClick={() => switchTab("chat")}>
              <ChatIcon /> 💬 Chat
            </button>
            <button className={`topbar-tab ${activeTab === "history" ? "active" : ""}`} onClick={() => switchTab("history")}>
              <HistoryIcon /> 📋 History
            </button>
            <button className={`topbar-tab ${activeTab === "about" ? "active" : ""}`} onClick={() => switchTab("about")}>
              <AboutIcon /> ✦ About
            </button>
          </nav>
        </div>
        <div className="topbar-center">
          {activeTab === "chat" && currentChat && (
            <span className="topbar-chat-name">{currentChat.name}</span>
          )}
        </div>
        <div className="topbar-right">
          <button className="topbar-btn" onClick={newChat} title="New Chat"><NewChatIcon /></button>
          <button className="topbar-btn" onClick={() => setShowSearch(true)} title="Search (Ctrl+K)"><SearchIcon /></button>
          <button className="topbar-btn" onClick={() => setShowSettings(true)} title="Settings"><SettingsIcon /></button>
          <button className="topbar-btn" onClick={toggleTheme} title="Toggle theme">
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
          <button className={`topbar-btn ${syncState === "syncing" ? "active" : ""}`} onClick={() => { if (syncToken) { syncToServer(); } else { setShowSettings(true); } }} title={syncState === "online" ? "Cloud synced" : syncState === "syncing" ? "Syncing..." : "Cloud sync offline"}>
            {syncState === "online" ? "☁️" : syncState === "syncing" ? "🔄" : "🌥️"}
          </button>
          <div className="topbar-user" onClick={() => { setProfileName(user?.name || ""); setShowProfileModal(true); }}>
            <div className="topbar-avatar" style={{ background: COMPANIONS.find((c) => c.id === (user?.companion || "nova"))?.gradient || "#cbd5e1", overflow: "hidden" }}>
              {user?.avatar && user.avatar.startsWith("data:") ? <img src={user.avatar} alt="" style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }} /> : (COMPANIONS.find((c) => c.id === (user?.companion || "nova"))?.emoji || "✦")}
            </div>
            <span className="topbar-user-name">{user?.name || "User"}</span>
          </div>
              <button className="topbar-btn logout-btn" onClick={logout} title="Sign out">🚪 Sign out</button>
        </div>
      </header>

      {showSearch && (
        <div className="search-overlay">
          <div className="search-bar-wrap">
            <div className="search-bar">
              <SearchIcon />
              <input ref={searchInputRef} type="text" placeholder="Search chats..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} onKeyDown={(e) => e.key === "Escape" && setShowSearch(false)} />
              <button className="search-close" onClick={() => { setShowSearch(false); setSearchQuery(""); }}>✕</button>
            </div>
            {searchQuery.trim() && (() => {
              const results = [];
              const q = searchQuery.toLowerCase();
              const searchedChats = new Map();
              for (const chat of chats) {
                searchedChats.set(chat.id, chat);
                for (const msg of chat.messages) {
                  const text = typeof msg.content === "string" ? msg.content : msg.content.map(p => p.text || "").join(" ");
                  if (text.toLowerCase().includes(q)) {
                    results.push({ chat, msg, text });
                    if (results.length >= 20) break;
                  }
                }
                if (results.length >= 20) break;
              }
              if (results.length < 20) {
                for (let i = 0; i < localStorage.length; i++) {
                  const key = localStorage.key(i);
                  if (!key || !key.startsWith("chatbox_chat_")) continue;
                  const chatId = key.replace("chatbox_chat_", "");
                  if (searchedChats.has(chatId)) continue;
                  try {
                    const chat = JSON.parse(localStorage.getItem(key));
                    if (!chat?.messages) continue;
                    searchedChats.set(chatId, chat);
                    for (const msg of chat.messages) {
                      const text = typeof msg.content === "string" ? msg.content : msg.content.map(p => p.text || "").join(" ");
                      if (text.toLowerCase().includes(q)) {
                        results.push({ chat, msg, text });
                        if (results.length >= 20) break;
                      }
                    }
                  } catch {}
                  if (results.length >= 20) break;
                }
              }
              return results.length > 0 ? (
                <div className="search-results">
                  {results.map((r, i) => (
                    <div key={i} className="search-result-item" onClick={() => { selectChat(r.chat.id); setShowSearch(false); setSearchQuery(""); }}>
                      <div className="search-result-chat">{r.chat.name}</div>
                      <div className="search-result-msg">{r.text.slice(0, 80)}{r.text.length > 80 ? "..." : ""}</div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="search-results"><div className="search-result-empty">🔍 No results found</div></div>
              );
            })()}
          </div>
        </div>
      )}

      <div className="main">
        {activeTab === "chat" && currentChat ? (
          <>
            <div className="chat-header">
              <div className="chat-header-info">
                <h1 className="chat-header-title">{currentChat.name}</h1>
                <span className="chat-header-meta">{currentChat.messages.length} msgs</span>
                <select className="chat-model-select" value={currentChat.model || ""} onChange={(e) => { const val = e.target.value; setChats((prev) => prev.map((c) => c.id === currentChatId ? { ...c, model: val || null } : c)); if (user) { setTimeout(() => { const saved = chats.find((c) => c.id === currentChatId); if (saved) saveChatToStorage({ ...saved, model: val || null }); }, 0); } }}>
                  <option value="">🧠 {selectedModel}</option>
                  <option value="openai/gpt-oss-20b">⚡ GPT-OSS 20B (Fast)</option>
                  <option value="openai/gpt-oss-120b">🚀 GPT-OSS 120B (Powerful)</option>
                  <option value="qwen/qwen3.6-27b">👁️ Qwen 3.6 27B (Vision)</option>
                </select>
              </div>
              <div className="chat-header-actions">
                <button className={`chat-header-btn ${soundEnabled ? "active" : ""}`} onClick={() => setSoundEnabled(!soundEnabled)} title="Notification sound">
                  <SpeakerIcon />
                </button>
                <button className="chat-header-btn" onClick={() => setShowSearch(true)} title="Search (Ctrl+K)"><SearchIcon /></button>
                <button className="chat-header-btn" onClick={() => exportChat("txt")} title="Export as text"><DownloadIcon /></button>
                <button className={`chat-header-btn ${callStatus !== "idle" ? "active" : ""}`} onClick={callStatus !== "idle" ? endVoiceCall : startVoiceCall} title={callStatus !== "idle" ? "End call" : "Voice call"}>
                  {callStatus !== "idle" ? <PhoneOffIcon /> : <PhoneIcon />}
                </button>
                <button className={`chat-header-btn ${autoSpeak ? "active" : ""}`} onClick={() => setAutoSpeak(!autoSpeak)} title="Voice output">
                  <SpeakerIcon />
                </button>
                <button className="chat-header-btn" onClick={() => setShowSettings(true)} title="Settings"><SettingsIcon /></button>
                <button className="chat-header-btn" onClick={toggleTheme} title="Toggle theme">
                  {theme === "dark" ? <SunIcon /> : <MoonIcon />}
                </button>
              </div>
            </div>

            <div className="messages">
              {[...messages].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0)).map((msg, i) => (
                <div key={msg.createdAt + i} className={`message ${msg.role} ${msg.pinned ? "pinned" : ""}`}>
                  <div className={`avatar ${msg.role}`}>
                    {msg.role === "user" ? <UserIcon size={16} /> : <BotIcon type={logoType} size={16} />}
                  </div>
                  <div className={`bubble ${speakingId === msg.content ? "speaking" : ""}`}>
                    <div className="msg-meta">
                      <span className="msg-role">{msg.role === "user" ? "You" : "AI"}</span>
                      <span className="msg-time">{formatTime(msg.createdAt || Date.now())}</span>
                      <div className="msg-actions">
                        {msg.role === "user" && msg.content && (
                          <button className="msg-action-btn" onClick={() => { setEditingMsgId(i); setEditText(msg.content); }} title="Edit"><EditIcon /></button>
                        )}
                        <button className="msg-action-btn" onClick={() => deleteMessage(i)} title="Delete"><DeleteIcon /></button>
                        <button className={`msg-action-btn ${msg.pinned ? "active" : ""}`} onClick={() => togglePin(i)} title={msg.pinned ? "Unpin" : "Pin"}>
                          {msg.pinned ? <PinFilledIcon /> : <PinIcon />}
                        </button>
                      </div>
                    </div>
                    {editingMsgId === i ? (
                      <div className="edit-area">
                        <textarea className="edit-input" value={editText} onChange={(e) => setEditText(e.target.value)} />
                        <div className="edit-actions">
                          <button className="edit-cancel" onClick={() => setEditingMsgId(null)}>Cancel</button>
                          <button className="edit-save" onClick={() => editMessage(i, editText)}>Save</button>
                        </div>
                      </div>
                    ) : (
                      <div className="bubble-content">
                        {Array.isArray(msg.content) ? (
                          <>
                            {msg.content.map((part, pi) => {
                              if (part.type === "text") {
                                return <MarkdownContent key={pi} content={part.text} />;
                              }
                              if (part.type === "image_url") {
                                return <img key={pi} src={part.image_url.url} className="chat-image" alt="Shared image" onClick={() => setExpandedImage(part.image_url.url)} />;
                              }
                              return null;
                            })}
                          </>
                        ) : (
                          <MarkdownContent content={msg.content} />
                        )}
                        {msg.role === "assistant" && msg.read && <span className="read-receipt"><CheckIcon /></span>}
                      </div>
                    )}
                    {msg.role === "assistant" && msg.content && (
                      <button className={`speak-btn ${speakingId === msg.content ? "active" : ""}`} onClick={() => speakText(msg.content, msg.content)} title={speakingId === msg.content ? "Stop" : "Read aloud"}>
                        {speakingId === msg.content ? <SpeakerOffIcon /> : <SpeakerIcon />}
                      </button>
                    )}
                  </div>
                </div>
              ))}
              {loading && messages[messages.length - 1]?.content === "" && (
                <div className="message assistant">
                  <div className="avatar assistant"><BotIcon type={logoType} size={16} /></div>
                  <div className="bubble typing-indicator">
                    <span /><span /><span />
                  </div>
                </div>
              )}
              {error && <div className="error-msg">{error}</div>}
            </div>

            <div className={`drag-overlay ${dragOver ? "active" : ""}`} onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop}>
              <div className="drag-overlay-text"><ImageIcon /> Drop images anywhere</div>
            </div>
            <form className="input-bar" onSubmit={handleSend}>
              {images.length > 0 && (
                <div className="image-preview-bar">
                  {images.map((img, i) => (
                    <div key={i} className="image-preview-item">
                      <img src={img} alt="Preview" />
                      <button type="button" className="image-preview-remove" onClick={() => removeImage(i)}>×</button>
                    </div>
                  ))}
                </div>
              )}
              <div className="input-wrap">
                <input ref={imageInputRef} type="file" accept="image/*" multiple style={{ display: "none" }} onChange={handleImageSelect} />
                <button type="button" className="input-icon-btn" onClick={() => imageInputRef.current?.click()} title="Attach image"><ImageIcon /></button>
                <textarea
                  ref={textareaRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  onPaste={handlePaste}
                  placeholder="Type your message..."
                  rows={1}
                />
                <button type="button" className={`mic-btn ${isListening ? "listening" : ""}`} onClick={toggleMic} title={isListening ? "Stop" : "Voice input"}>
                  {isListening ? <MicFilledIcon /> : <MicIcon />}
                </button>
                <button type="submit" disabled={loading || (!input.trim() && images.length === 0)}><SendIcon /></button>
              </div>
            </form>
          </>
        ) : activeTab === "history" ? (
          <div className="page-content">
            <div className="history-list">
              {chats.length === 0 ? (
                <div className="empty-page">
                  <HistoryIcon />
                  <h2>💬 No conversations yet</h2>
                  <p>Start a new chat to see your history here.</p>
                  <button className="start-chat-btn" onClick={() => { newChat(); switchTab("chat"); }}>✨ Start a chat</button>
                </div>
              ) : (
                [...chats].reverse().map((chat) => (
                  <div key={chat.id} className="history-item" onClick={() => selectChat(chat.id)}>
                    <div className="history-item-icon"><ChatIcon /></div>
                    <div className="history-item-body">
                      <div className="history-item-name">{chat.name}</div>
                      <div className="history-item-preview">{chat.messages.length > 1 ? chat.messages[1]?.content?.slice(0, 100) || "No messages" : "No messages"}</div>
                    </div>
                    <div className="history-item-meta">
                      <span>{new Date(chat.createdAt).toLocaleDateString()}</span>
                      <button className="history-item-delete" onClick={(e) => deleteChat(chat.id, e)}><DeleteIcon /></button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ) : activeTab === "about" ? (
          <div className="page-content">
            <div className="about-page">
              <div className="about-hero">
                <div className="about-logo"><BotIcon type={logoType} size={40} /></div>
                <h2>Axiom</h2>
                <p className="about-version">v1.0.0</p>
              </div>
              <div className="about-section">
                <h3>Your AI Companion</h3>
                <p>Axiom is a friendly space where you can chat, think out loud, and explore ideas with an AI companion who genuinely cares. No fuss, just good conversation.</p>
              </div>
              <div className="about-section">
                <h3>Features</h3>
                <div className="about-features">
                  <div className="about-feature">
                    <ChatIcon /> <span>Multiple chat history</span>
                  </div>
                  <div className="about-feature">
                    <ImageIcon /> <span>Image understanding</span>
                  </div>
                  <div className="about-feature">
                    <PhoneIcon /> <span>Voice call mode</span>
                  </div>
                  <div className="about-feature">
                    <MicIcon /> <span>Voice input</span>
                  </div>
                  <div className="about-feature">
                    <SpeakerIcon /> <span>Text-to-speech</span>
                  </div>
                  <div className="about-feature">
                    <AboutIcon /> <span>AI companion personas</span>
                  </div>
                </div>
              </div>
              <div className="about-section">
                <h3>Stack</h3>
                <p>Frontend: React + Vite<br/>Backend: Express<br/>Streaming: SSE</p>
              </div>
              <div className="about-footer">
                Built with ♥
              </div>
            </div>
          </div>
        ) : (
          <div className="page-content">
            <div className="empty-page">
              <BotIcon type={logoType} size={48} />
              <h2>🌙 No chat selected</h2>
              <p>Create a new conversation to get started.</p>
              <button className="start-chat-btn" onClick={newChat}>✨ New Chat</button>
            </div>
          </div>
        )}
      </div>

      {showRating && (
        <div className="modal-overlay" onClick={() => { setShowRating(false); setRatingValue(0); }}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            {submittedRating ? (
              <>
                <div className="modal-thanks">Thank you!</div>
                <p className="modal-thanks-sub">Your feedback helps us improve.</p>
              </>
            ) : (
              <>
                <div className="modal-icon"><BotIcon type={logoType} size={24} /></div>
                <h3 className="modal-title">How are we doing?</h3>
                <p className="modal-sub">Your feedback means the world to us</p>
                <div className="star-rating">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button key={star} className={`star-btn ${ratingValue >= star ? "filled" : ""}`} onClick={() => submitRating(star)}>
                      <StarIcon filled={ratingValue >= star} />
                    </button>
                  ))}
                </div>
                <div className="star-labels">
                  <span>Needs work</span>
                  <span>Loving it</span>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {showSettings && (
        <div className="modal-overlay" onClick={() => setShowSettings(false)}>
          <div className="modal-card modal-card-wide" onClick={(e) => e.stopPropagation()}>
            <div className="modal-icon"><SettingsIcon /></div>
            <h3 className="modal-title">Settings</h3>
            <p className="modal-sub">Customize your experience</p>
            <div className="settings-field">
              <label>📝 System Prompt</label>
              <textarea className="modal-textarea" value={systemPrompt} onChange={(e) => updateSystemPrompt(e.target.value)} rows={4} />
              <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
                <button className="modal-btn secondary" style={{ flex: 0, padding: "6px 12px", fontSize: 12 }} onClick={() => setShowSavePrompt(true)}>💾 Save</button>
                {savedPrompts.length > 0 && (
                  <select className="folder-select" style={{ flex: 1 }} value="" onChange={(e) => { if (e.target.value) { const p = savedPrompts.find(x => x.id === e.target.value); if (p) loadPrompt(p); } }}>
                    <option value="">📂 Load saved...</option>
                    {savedPrompts.map((p) => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                )}
                <button className="modal-btn secondary" style={{ flex: 0, padding: "6px 12px", fontSize: 12 }} onClick={() => updateSystemPrompt(DEFAULT_PROMPT)}>🔄 Reset</button>
              </div>
            </div>
            {showSavePrompt && (
              <div className="settings-field" style={{ padding: "8px 12px", background: "var(--bg3)", borderRadius: 10, marginBottom: 12 }}>
                <label style={{ fontSize: 12, marginBottom: 4 }}>📁 Prompt Name</label>
                <div style={{ display: "flex", gap: 6 }}>
                  <input type="text" className="auth-field-input" style={{ flex: 1, background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 8, padding: "8px 10px", color: "var(--text)", fontFamily: "inherit", fontSize: 13, outline: "none" }} placeholder="e.g. Friendly Tutor" value={promptName} onChange={(e) => setPromptName(e.target.value)} onKeyDown={(e) => e.key === "Enter" && saveCurrentPrompt()} autoFocus />
                  <button className="modal-btn primary" style={{ padding: "8px 14px", margin: 0, flex: 0, fontSize: 13 }} onClick={saveCurrentPrompt}>Save</button>
                  <button className="modal-btn secondary" style={{ padding: "8px 14px", margin: 0, flex: 0, fontSize: 13 }} onClick={() => { setShowSavePrompt(false); setPromptName(""); }}>Cancel</button>
                </div>
              </div>
            )}
            {savedPrompts.length > 0 && (
              <div className="settings-field" style={{ marginBottom: 12 }}>
                <label style={{ fontSize: 11, color: "var(--text3)", marginBottom: 4 }}>Saved Prompts</label>
                <div style={{ display: "flex", flexDirection: "column", gap: 4, maxHeight: 120, overflowY: "auto" }}>
                  {savedPrompts.map((p) => (
                    <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 8px", borderRadius: 6, background: "var(--bg3)", fontSize: 12 }}>
                      <span style={{ flex: 1, color: "var(--text2)" }}>📄 {p.name}</span>
                      <button style={{ background: "none", border: "none", color: "var(--accent-color, #cbd5e1)", cursor: "pointer", fontSize: 11, fontFamily: "inherit", padding: "2px 6px", borderRadius: 4 }} onClick={() => loadPrompt(p)}>Load</button>
                      <button style={{ background: "none", border: "none", color: "var(--text3)", cursor: "pointer", fontSize: 11, fontFamily: "inherit", padding: "2px 6px", borderRadius: 4 }} onClick={() => deletePrompt(p.id)}>✕</button>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div className="settings-field">
              <label>Theme</label>
              <div className="theme-selector">
                <button className={`theme-option ${theme === "dark" ? "active" : ""}`} onClick={() => toggleTheme()}><MoonIcon /> Dark</button>
                <button className={`theme-option ${theme === "light" ? "active" : ""}`} onClick={() => toggleTheme()}><SunIcon /> Light</button>
              </div>
            </div>
            <div className="settings-field">
              <label>AI Model</label>
              <select className="folder-select" value={selectedModel} onChange={(e) => { setSelectedModel(e.target.value); localStorage.setItem("axiom_model", e.target.value); }}>
                <option value="openai/gpt-oss-20b">GPT-OSS 20B (Fast)</option>
                <option value="openai/gpt-oss-120b">GPT-OSS 120B (Powerful)</option>
                <option value="qwen/qwen3.6-27b">Qwen 3.6 27B (Vision)</option>
              </select>
            </div>
            <div className="settings-field">
              <label>☁️ Cloud Sync</label>
              {syncToken ? (
                <div style={{ display: "flex", gap: 8, alignItems: "center", padding: "8px 12px", background: "var(--bg3)", borderRadius: 8, fontSize: 13 }}>
                  <span style={{ flex: 1, color: "var(--text2)" }}>✅ Synced to cloud</span>
                  <button className="modal-btn secondary" style={{ padding: "6px 12px", margin: 0, flex: 0, fontSize: 12 }} onClick={() => { setSyncToken(null); setSyncState("offline"); localStorage.removeItem("axiom_sync_token"); }}>Disconnect</button>
                </div>
              ) : (
                <div style={{ display: "flex", gap: 8 }}>
                  <input type="email" className="auth-field-input" style={{ flex: 1, background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 10, padding: "10px 12px", color: "var(--text)", fontFamily: "inherit", fontSize: 13, outline: "none" }} placeholder="Cloud email" value={authForm.email} onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })} />
                  <input type="password" className="auth-field-input" style={{ flex: 1, background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 10, padding: "10px 12px", color: "var(--text)", fontFamily: "inherit", fontSize: 13, outline: "none" }} placeholder="Password" value={authForm.password} onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })} />
                  <button className="modal-btn primary" style={{ padding: "10px 14px", margin: 0, flex: 0, fontSize: 12 }} onClick={async () => { try { const r = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: authForm.email, password: authForm.password }) }); if (r.ok) { const d = await r.json(); setSyncToken(d.token); localStorage.setItem("axiom_sync_token", d.token); setSyncState("online"); setAuthForm({ ...authForm, email: "", password: "" }); setTimeout(() => loadFromServer(), 100); } else { const e = await r.json(); setError(e.error); } } catch { setError("Could not connect"); } }}>Connect</button>
                </div>
              )}
            </div>
            <div className="settings-field">
              <label>🎨 App Icon</label>
              <div className="logo-selector">
                {LOGO_OPTIONS.map((opt) => (
                  <button key={opt.id} className={`logo-option ${(selectedLogo !== "default" ? selectedLogo : companion?.logo || "rocket") === opt.id ? "active" : ""}`} onClick={() => updateLogo(opt.id)}>
                    <BotIcon type={opt.id} size={24} />
                    <span>{opt.label}</span>
                  </button>
                ))}
                <button className={`logo-option ${selectedLogo === "default" ? "active" : ""}`} onClick={() => updateLogo("default")}>
                  <BotIcon type={companion?.logo || "rocket"} size={24} />
                  <span>Auto</span>
                </button>
              </div>
            </div>
            <div className="settings-field">
              <label>Voice & Speech</label>
              <div className="voice-settings">
                <div className="voice-setting-row">
                  <span className="voice-setting-label">Voice</span>
                  <select className="folder-select" value={voiceURI} onChange={(e) => { setVoiceURI(e.target.value); localStorage.setItem("axiom_voice_uri", e.target.value); }}>
                    <option value="">System default</option>
                    {voices.map((v) => (
                      <option key={v.voiceURI} value={v.voiceURI}>{v.name} ({v.lang})</option>
                    ))}
                  </select>
                </div>
                <div className="voice-setting-row">
                  <span className="voice-setting-label">Speed: {speechRate.toFixed(1)}x</span>
                  <input type="range" min="0.5" max="2.0" step="0.1" value={speechRate} onChange={(e) => { const v = parseFloat(e.target.value); setSpeechRate(v); localStorage.setItem("axiom_speech_rate", v.toString()); }} className="voice-slider" />
                </div>
              </div>
            </div>
            <div className="modal-actions">
                <button className="modal-btn primary" onClick={() => setShowSettings(false)}>✅ Done</button>
            </div>
          </div>
        </div>
      )}

      {showFolderModal && (
        <div className="modal-overlay" onClick={() => { setShowFolderModal(false); setNewFolderName(""); }}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-icon"><FolderIcon /></div>
            <h3 className="modal-title">Chat Folders</h3>
            <p className="modal-sub">Organize your conversations</p>
            {folders.length > 0 && (
              <div className="folder-list">
                {folders.map((f) => (
                  <div key={f.id} className="folder-list-item">
                    <FolderIcon /> <span>{f.name}</span>
                    <button className="folder-list-del" onClick={() => { const upd = folders.filter((x) => x.id !== f.id); setFolders(upd); localStorage.setItem("chatbox_folders", JSON.stringify(upd)); }}><DeleteIcon /></button>
                  </div>
                ))}
              </div>
            )}
            <div className="settings-field" style={{ marginTop: 12 }}>
              <label>New Folder</label>
              <div style={{ display: "flex", gap: 8 }}>
                <input type="text" className="auth-field-input" style={{ flex: 1, background: "var(--bg3)", border: "1px solid var(--border2)", borderRadius: 10, padding: "10px 12px", color: "var(--text)", fontFamily: "inherit", fontSize: 13, outline: "none" }} placeholder="Folder name" value={newFolderName} onChange={(e) => setNewFolderName(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addFolder()} />
                <button className="modal-btn primary" style={{ padding: "10px 16px", margin: 0, flex: 0 }} onClick={addFolder}>Add</button>
              </div>
            </div>
            {currentChat && (
              <div className="settings-field">
                <label>Move current chat to folder</label>
                <select className="folder-select" value={currentChat.folder || ""} onChange={(e) => { setChatFolder(currentChat.id, e.target.value || null); }}>
                  <option value="">No folder</option>
                  {folders.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
                </select>
              </div>
            )}
            <div className="modal-actions" style={{ marginTop: 8 }}>
              <button className="modal-btn primary" onClick={() => { setShowFolderModal(false); setNewFolderName(""); }}>Done</button>
            </div>
          </div>
        </div>
      )}

      {showProfileModal && (
        <div className="modal-overlay" onClick={() => setShowProfileModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-icon"><UserIcon size={24} /></div>
            <h3 className="modal-title">👤 Edit Profile</h3>
            <p className="modal-sub">Update your display name and avatar</p>
            <div className="settings-field">
              <label>🖼️ Avatar</label>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                <div className="topbar-avatar" style={{ width: 48, height: 48, fontSize: 20, background: COMPANIONS.find((c) => c.id === (user?.companion || "nova"))?.gradient || "#cbd5e1" }}>
                  {(user?.avatar && user.avatar.startsWith("data:")) ? <img src={user.avatar} alt="Avatar" style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }} /> : (COMPANIONS.find((c) => c.id === (user?.companion || "nova"))?.emoji || "✦")}
                </div>
                <button className="modal-btn secondary" style={{ flex: 0, padding: "6px 12px", margin: 0, fontSize: 12 }} onClick={() => { const input = document.createElement("input"); input.type = "file"; input.accept = "image/*"; input.onchange = (e) => { const f = e.target.files?.[0]; if (f) { const r = new FileReader(); r.onload = (ev) => { const dataUrl = ev.target.result; setUser((prev) => ({ ...prev, avatar: dataUrl })); localStorage.setItem("chatbox_current_user", JSON.stringify({ ...user, avatar: dataUrl })); }; r.readAsDataURL(f); } }; input.click(); }}>📷 Upload</button>
                {user?.avatar && <button className="modal-btn secondary" style={{ flex: 0, padding: "6px 12px", margin: 0, fontSize: 12 }} onClick={() => { setUser((prev) => ({ ...prev, avatar: "" })); localStorage.setItem("chatbox_current_user", JSON.stringify({ ...user, avatar: "" })); }}>Remove</button>}
              </div>
            </div>
            <div className="settings-field">
              <label>📝 Display Name</label>
              <input type="text" className="auth-field-input" style={{ width: "100%", background: "var(--bg3)", border: "1px solid var(--border2)", borderRadius: 12, padding: "12px 14px", color: "var(--text)", fontFamily: "inherit", fontSize: 14, outline: "none" }} placeholder="Your name" value={profileName} onChange={(e) => setProfileName(e.target.value)} onKeyDown={(e) => e.key === "Enter" && updateProfile()} />
            </div>
            <div className="modal-actions">
              <button className="modal-btn secondary" onClick={() => setShowProfileModal(false)}>Cancel</button>
              <button className="modal-btn primary" onClick={updateProfile}>Save</button>
            </div>
          </div>
        </div>
      )}

      {showFeedbackModal && (
        <div className="modal-overlay" onClick={() => setShowFeedbackModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-icon"><FeedbackIcon /></div>
                <h3 className="modal-title">Send Feedback</h3>
                <p className="modal-sub">We're all ears — what's on your mind?</p>
                <textarea className="modal-textarea" placeholder="Tell us what you think..." rows={4} />
            <div className="modal-actions">
              <button className="modal-btn secondary" onClick={() => setShowFeedbackModal(false)}>Cancel</button>
              <button className="modal-btn primary" onClick={() => { alert("Thanks for your feedback!"); setShowFeedbackModal(false); }}>Send</button>
            </div>
          </div>
        </div>
      )}

      {expandedImage && (
        <div className="modal-overlay image-expand-overlay" onClick={() => setExpandedImage(null)}>
          <img src={expandedImage} className="image-expanded" alt="Expanded" onClick={(e) => e.stopPropagation()} />
        </div>
      )}

      {callStatus !== "idle" && (
        <div className="call-screen-overlay">
          <div className="call-screen">
            <div className="call-avatar-area">
              <div className={`call-avatar-ring ${callStatus === "listening" ? "listening" : "speaking"}`}>
                <div className="call-avatar-ring-inner">
                  <BotIcon type={logoType} size={48} />
                </div>
              </div>
              <div className="call-status-text">
                {callStatus === "listening" ? "Listening..." : "Speaking..."}
              </div>
            </div>

            <div className="call-transcript-area">
              {callMessages.length === 0 && !liveTranscript && (
                <div className="call-transcript-empty">Say something to start the conversation...</div>
              )}
              {callMessages.map((msg, i) => (
                <div key={i} className={`call-transcript-msg ${msg.role}`}>
                  <span className="call-transcript-label">{msg.role === "user" ? "You" : "AI"}</span>
                  <span className="call-transcript-text">{typeof msg.content === "string" ? msg.content : "[image]"}</span>
                </div>
              ))}
              {liveTranscript && (
                <div className="call-transcript-msg user live">
                  <span className="call-transcript-label">You</span>
                  <span className="call-transcript-text">{liveTranscript}</span>
                </div>
              )}
            </div>

            <div className="call-timer-display">{formatCallTime(callStartTime)}</div>

            <button className="call-end-btn" onClick={endVoiceCall}>
              <PhoneOffIcon />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
