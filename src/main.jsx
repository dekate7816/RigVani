import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  BookOpen, Brain, ChevronRight, Copy, Flame, Flower2, Globe2,
  Heart, Menu, MessageCircle, Moon, RotateCcw, Search,
  Send, ShieldPlus, Sparkles, Star, Sun, Target, Wind, X, Zap
} from "lucide-react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Stars, Text } from "@react-three/drei";
import { mantras, categories, suggestedQuestions } from "./data/mantras.js";
import { AudioPlayer } from "./components/AudioPlayer.jsx";
import "./styles/globals.css";
import "./styles.css";

/* ── Icon registry ── */
const ICONS = { BookOpen, Brain, Flame, Flower2, Globe2, Heart, ShieldPlus, Sparkles, Sun, Target, Wind, Zap };
function Icon({ name, size = 20 }) {
  const C = ICONS[name] || Sparkles;
  return <C size={size} strokeWidth={1.8} />;
}

/* ── 3-D sacred scene ── */
function SacredScene() {
  function TextRing({ r, speed, text, color, count = 8 }) {
    const ref = useRef();
    useFrame((_, dt) => {
      ref.current.rotation.z += dt * speed;
      ref.current.rotation.x += dt * speed * 0.25;
    });
    const texts = useMemo(() => {
      return Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2;
        const x = Math.cos(angle) * r;
        const y = Math.sin(angle) * r;
        return { x, y, rotation: -angle };
      });
    }, [r, count]);
    return (
      <group ref={ref}>
        {texts.map((t, i) => (
          <Text
            key={i}
            position={[t.x, t.y, 0]}
            rotation={[0, 0, t.rotation]}
            fontSize={0.15}
            color={color}
            anchorX="center"
            anchorY="middle"
          >
            {text}
          </Text>
        ))}
      </group>
    );
  }
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
      <ambientLight intensity={1.6} />
      <pointLight position={[3, 4, 3]} intensity={8} color="#f0c35a" />
      <Stars radius={40} depth={18} count={1000} factor={2.2} fade />
      <Float speed={1.4} rotationIntensity={0.5} floatIntensity={0.6}>
        <mesh>
          <sphereGeometry args={[0.9, 64, 64]} />
          <meshStandardMaterial
            color="#1a5f2a"
            roughness={0.6}
            metalness={0.1}
            emissive="#0a3a1a"
            emissiveIntensity={0.2}
          />
        </mesh>
      </Float>
      <TextRing r={1.35} speed={0.35} text="Shiva" color="#d4af37" count={24} />
      <TextRing r={1.75} speed={-0.22} text="Namah" color="#e8620a" count={30} />
      <TextRing r={2.15} speed={0.16} text="Om" color="#8b1a1a" count={36} />
      <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.7} />
    </Canvas>
  );
}

/* ── Difficulty badge ── */
function DiffBadge({ d }) {
  const cls = d === "Beginner" ? "diff-beginner" : d === "Intermediate" ? "diff-intermediate" : "diff-advanced";
  return <span className={`difficulty-badge ${cls}`}>{d}</span>;
}

/* ── Mantra card ── */
function MantraCard({ mantra, onOpen, bookmarked, onBookmark, lang }) {
  return (
    <article className="mantra-card anim-fade-up" onClick={onOpen} role="button" tabIndex={0}
      onKeyDown={e => e.key === "Enter" && onOpen()}>
      <div className="mantra-card__top">
        <span className="icon-bubble"><Icon name={mantra.icon} /></span>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <DiffBadge d={mantra.difficulty} />
          {onBookmark && (
            <button className={`btn-icon bookmark-btn ${bookmarked ? "bookmarked" : ""}`}
              onClick={e => { e.stopPropagation(); onBookmark(e); }} aria-label="Bookmark">
              <Star size={16} fill={bookmarked ? "currentColor" : "none"} />
            </button>
          )}
        </div>
      </div>
      <h3>{lang === "hi" ? mantra.titleHi : mantra.title}</h3>
      <span className="source">{mantra.source} · {mantra.deity}</span>
      <p className="snippet">{mantra.sanskrit.split("\n")[0]}</p>
      <p>{lang === "hi" ? mantra.meaningSimpleHi : mantra.meaningSimple}</p>
      <div className="mantra-card__tags">
        {mantra.tags.slice(0, 3).map(t => <span className="tag" key={t}>{t}</span>)}
      </div>
    </article>
  );
}

/* ── Mantra modal ── */
function MantraModal({ mantra, close, bookmarked, toggleBookmark, lang }) {
  const [tab, setTab] = useState("simple");
  const [count, setCount] = useState(0);
  const progress = Math.min(100, (count / mantra.reps) * 100);

  useEffect(() => {
    const onKey = e => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  return (
    <div className="modal-overlay" onClick={close}>
      <div className="modal" onClick={e => e.stopPropagation()} role="dialog" aria-modal="true"
        aria-label={mantra.title}>
        {/* Header */}
        <div className="modal-header">
          <span className="icon-bubble"><Icon name={mantra.icon} /></span>
          <div>
            <h2>{lang === "hi" ? mantra.titleHi : mantra.title}</h2>
            <p>{mantra.source} · {mantra.deity}</p>
            {lang === "hi" && mantra.sourceHi && <p style={{opacity:0.7, fontSize:'0.9em', marginTop:2}}>{mantra.sourceHi} · {mantra.deityHi}</p>}
          </div>
          <div className="modal-header-actions">
            <button className={`btn-icon ${bookmarked ? "active" : ""}`} onClick={toggleBookmark} aria-label="Bookmark">
              <Star size={16} fill={bookmarked ? "currentColor" : "none"} />
            </button>
            <button className="btn-icon" onClick={close} aria-label="Close"><X size={18} /></button>
          </div>
        </div>

        {/* Real CDN audio player */}
        <AudioPlayer mantraId={mantra.id} />

        {/* Sanskrit */}
        <p className="sanskrit-display">{mantra.sanskrit}</p>
        <p className="trans-display">{mantra.trans}</p>

        {/* Info tabs */}
        <div className="modal-tabs">
          {["simple", "deep", "words"].map(t => (
            <button key={t} className={`modal-tab ${tab === t ? "active" : ""}`} onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>
        {tab === "simple" && (
          <div style={{ lineHeight: 1.7 }}>
            <p>{lang === "hi" ? mantra.meaningSimpleHi : mantra.meaningSimple}</p>
          </div>
        )}
        {tab === "deep"   && <p style={{ lineHeight: 1.7 }}>{mantra.meaningDeep}</p>}
        {tab === "words"  && (
          <div className="word-grid">
            {mantra.words.map((w, i) => (
              <div className="word-cell" key={i}>
                <strong>{w.s}</strong>
                <span>{w.r}</span>
                <p>{lang === "hi" ? w.mHi : w.m}</p>
              </div>
            ))}
          </div>
        )}

        {/* Practice panel */}
        <div className="practice-panel">
          <div className="practice-header">
            <strong>Practice mode</strong>
            <span className="practice-count">
              {count} / {mantra.reps} repetitions · Best time: {lang === "hi" ? mantra.bestTimeHi : mantra.bestTime}
            </span>
          </div>
          <div className="progress-bar"><div className="progress-bar__fill" style={{ width: `${progress}%` }} /></div>
          <div className="practice-actions">
            <button className="btn btn-primary" onClick={() => setCount(v => v + 1)}>Count repetition</button>
            <button className="btn btn-secondary" onClick={() => setCount(0)}><RotateCcw size={15} /> Reset</button>
            <button className="btn btn-secondary"
              onClick={() => navigator.clipboard.writeText(`${mantra.sanskrit}\n\n${mantra.trans}`)}>
              <Copy size={15} /> Copy
            </button>
          </div>
          {count >= mantra.reps && (
            <p style={{ marginTop: 12, color: "var(--saffron)", fontWeight: 700 }}>
              ✓ Practice complete. Well done.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Guidance response card ── */
function GuidanceCard({ guidance, setSelectedMantra, lang }) {
  const sections = [
    { label: "Understanding", icon: <Brain size={14} />, text: guidance.interpretation },
    { label: "Scripture", icon: <BookOpen size={14} />, text: guidance.verse, ref: guidance.scripture, isScripture: true },
    { label: "Psychology", icon: <Sparkles size={14} />, text: guidance.psychology },
    { label: "Advice", icon: <ChevronRight size={14} />, text: guidance.advice },
    { label: "Practice", icon: <Zap size={14} />, text: guidance.practice },
  ];
  return (
    <div className="anim-fade-up" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
        <span className="badge badge-saffron">{guidance.emotion}</span>
      </div>
      {sections.map(s => (
        <div className={`guidance-card ${s.isScripture ? "scripture-card" : ""}`} key={s.label}>
          <div className="guidance-card__section">
            <div className="guidance-card__label">{s.icon}{s.label}{s.ref && ` — ${s.ref}`}</div>
            <p className={s.isScripture ? "scripture-verse" : ""}>{s.text}</p>
          </div>
        </div>
      ))}
      {guidance.mantra && (
        <button className="mantra-cta" onClick={() => setSelectedMantra(guidance.mantra)}>
          <div className="mantra-cta-text">
            <strong>Suggested mantra: {guidance.mantra.title}</strong>
            <span>{guidance.mantra.sanskrit.split("\n")[0]}</span>
          </div>
          <ChevronRight size={18} style={{ color: "var(--saffron)", flexShrink: 0 }} />
        </button>
      )}
    </div>
  );
}

/* ══════════════════════════════════════
   PAGES
══════════════════════════════════════ */

function Home({ navigate, setSelectedMantra, lang }) {
  const heroContent = {
    en: {
      eyebrow: "Vedic wisdom platform",
      title: "Ancient wisdom\nfor modern life",
      subtitle: "Learn sacred mantras with Sanskrit, transliteration and meaning. Receive reflective guidance rooted in Hindu scriptures and modern psychology.",
      exploreBtn: "Explore mantras",
      guidanceBtn: "Seek guidance",
      stats: ["30 mantras", "6 categories", "188 emotions", "EN / हिं", "3D experience"]
    },
    hi: {
      eyebrow: "वैदिक ज्ञान मंच",
      title: "प्राचीन ज्ञान\nआधुनिक जीवन के लिए",
      subtitle: "संस्कृत, उच्चारण और अर्थ के साथ पवित्र मंत्र सीखें। हिंदू शास्त्रों और आधुनिक मनोविज्ञान पर आधारित प्रतिबिंबात्मक मार्गदर्शन प्राप्त करें।",
      exploreBtn: "मंत्र देखें",
      guidanceBtn: "मार्गदर्शन लें",
      stats: ["30 मंत्र", "6 श्रेणियां", "188 भावनाएं", "EN / हिं", "3D अनुभव"]
    }
  };

  const featuredContent = {
    en: {
      eyebrow: "Start here",
      title: "Featured mantras",
      subtitle: "Begin with these three foundational practices."
    },
    hi: {
      eyebrow: "यहां से शुरू करें",
      title: "विशेष मंत्र",
      subtitle: "इन तीन मौलिक अभ्यासों से शुरू करें।"
    }
  };

  const featureContent = {
    en: [
      { icon: "BookOpen", title: "Learn", text: "Sanskrit text, transliteration, word-by-word meanings and simple or deep explanations for every mantra." },
      { icon: "Brain",    title: "Reflect", text: "Guidance connects your emotional state with scripture, psychology and a suggested practice." },
      { icon: "Target",   title: "Practice", text: "Track repetitions, copy text, and build a daily routine with the built-in practice counter." },
    ],
    hi: [
      { icon: "BookOpen", title: "सीखें", text: "हर मंत्र के लिए संस्कृत पाठ, उच्चारण, शब्द-दर-शब्द अर्थ और सरल या गहरी व्याख्याएं।" },
      { icon: "Brain",    title: "चिंतन", text: "मार्गदर्शन आपकी भावनात्मक स्थिति को शास्त्र, मनोविज्ञान और सुझाई गई प्रथा से जोड़ता है।" },
      { icon: "Target",   title: "अभ्यास", text: "पुनरावृत्तियों को ट्रैक करें, पाठ कॉपी करें, और अंतर्निहित अभ्यास काउंटर के साथ दैनिक दिनचर्या बनाएं।" },
    ]
  };

  const content = heroContent[lang];
  const featured = featuredContent[lang];
  const features = featureContent[lang];

  return (
    <>
      <section className="container">
        <div className="hero">
          <div className="hero-copy anim-fade-up">
            <span className="eyebrow"><Sparkles size={14} />{content.eyebrow}</span>
            <h1>
              <span>{content.title.split('\n')[0]}</span>
              <br />
              <em>{content.title.split('\n')[1]}</em>
            </h1>
            <p>{content.subtitle}</p>
            <div className="hero-actions">
              <button className="btn btn-primary" onClick={() => navigate("mantras")}>
                {content.exploreBtn} <ChevronRight size={17} />
              </button>
              <button className="btn btn-secondary" onClick={() => navigate("guidance")}>
                <MessageCircle size={17} /> {content.guidanceBtn}
              </button>
            </div>
            <div className="hero-stats">
              {content.stats.map((s, i) => (
                <span className="hero-stat" key={i}>{s}</span>
              ))}
            </div>
          </div>
          <div className="hero-scene"><SacredScene /></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">{featured.eyebrow}</span>
            <h2>{featured.title}</h2>
            <p>{featured.subtitle}</p>
          </div>
          <div className="card-grid card-grid-3">
            {mantras.slice(0, 3).map(m => (
              <MantraCard key={m.id} mantra={m} onOpen={() => setSelectedMantra(m)} lang={lang} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="feature-band">
            {features.map(f => (
              <div className="feature-card" key={f.title}>
                <div className="feature-icon"><Icon name={f.icon} size={22} /></div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Mantras({ activeCategory, setActiveCategory, query, setQuery, setSelectedMantra, bookmarks, setBookmarks, lang }) {
  const filtered = useMemo(() => {
    const lower = query.toLowerCase();
    return mantras.filter(m => {
      const catOk = activeCategory === "all" || m.category === activeCategory;
      const hay = [m.title, m.titleHi, m.source, m.meaningSimple, m.meaningSimpleHi, m.sanskrit, ...m.tags].join(" ").toLowerCase();
      return catOk && (!lower || hay.includes(lower));
    });
  }, [activeCategory, query]);

  return (
    <section className="page container">
      <div className="page-head anim-fade-up">
        <span className="eyebrow">Sacred library</span>
        <h1>Mantras</h1>
        <p>Search, study, bookmark and practise foundational Vedic chants.</p>
      </div>

      <div className="toolbar">
        <label className="search-box">
          <Search size={17} style={{ color: "var(--muted)", flexShrink: 0 }} />
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search mantras…" />
          {query && (
            <button className="btn-ghost" style={{ padding: "0 4px" }} onClick={() => setQuery("")}>
              <X size={15} />
            </button>
          )}
        </label>
        <div className="filters">
          {categories.map(c => (
            <button key={c.id} className={`chip ${activeCategory === c.id ? "active" : ""}`}
              onClick={() => setActiveCategory(c.id)}>
              <Icon name={c.icon} size={14} />{c.name}
            </button>
          ))}
        </div>
      </div>

      <p className="result-count">{filtered.length} result{filtered.length !== 1 ? "s" : ""}</p>

      <div className="card-grid">
        {filtered.map(m => (
          <MantraCard key={m.id} mantra={m} onOpen={() => setSelectedMantra(m)}
            bookmarked={bookmarks.includes(m.id)}
            onBookmark={e => {
              e.stopPropagation();
              setBookmarks(cur => cur.includes(m.id) ? cur.filter(id => id !== m.id) : [...cur, m.id]);
            }}
            lang={lang} />
        ))}
        {filtered.length === 0 && (
          <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "60px 0", color: "var(--muted)" }}>
            <Sparkles size={32} style={{ margin: "0 auto 12px" }} />
            <p>No mantras match your search. Try a different term.</p>
          </div>
        )}
      </div>
    </section>
  );
}

function Guidance({ bookmarkedMantras, setSelectedMantra, lang }) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef();

  const guidanceContent = {
    en: {
      questionsTitle: "Questions to explore",
      bookmarksTitle: "Your bookmarks",
      headerTitle: "Seek guidance",
      headerSubtitle: "Reflection from scripture, practice and psychology.",
      placeholder: "Ask a question or share what's on your mind...",
      send: "Send",
      welcomeTitle: "What is on your mind?",
      welcomeSubtitle: "Share a situation or feeling. RigVani will offer a scripture lens, a psychological insight and a practical step.",
      apiError: "Could not reach the API. Is the server running?"
    },
    hi: {
      questionsTitle: "प्रश्न अन्वेषण करें",
      bookmarksTitle: "आपके बुकमार्क",
      headerTitle: "मार्गदर्शन लें",
      headerSubtitle: "शास्त्र, अभ्यास और मनोविज्ञान से प्रतिबिंब।",
      placeholder: "एक प्रश्न पूछें या अपने मन की बात साझा करें...",
      send: "भेजें",
      welcomeTitle: "आपके मन में क्या है?",
      welcomeSubtitle: "एक स्थिति या भावना साझा करें। रिगवानी शास्त्र दृष्टिकोण, मनोवैज्ञानिक अंतर्दृष्टि और एक व्यावहारिक कदम प्रदान करेगा।",
      apiError: "API तक नहीं पहुंच सका। क्या सर्वर चल रहा है?"
    }
  };

  const content = guidanceContent[lang];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function ask(text = input) {
    const clean = text.trim();
    if (!clean || loading) return;
    setInput("");
    setMessages(cur => [...cur, { role: "user", text: clean }]);
    setLoading(true);
    try {
      const res = await fetch("/api/guidance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: clean })
      });
      const data = await res.json();
      setMessages(cur => [...cur, { role: "assistant", guidance: data.guidance }]);
    } catch {
      setMessages(cur => [...cur, { role: "assistant", guidance: null, error: true }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="guidance-layout container">
      {/* Sidebar */}
      <aside className="guidance-sidebar">
        <div className="sidebar-section">
          <h3>{content.questionsTitle}</h3>
          {suggestedQuestions.map(q => (
            <button key={q} className="sidebar-btn" onClick={() => ask(q)}>{q}</button>
          ))}
        </div>
        {bookmarkedMantras.length > 0 && (
          <div className="sidebar-section">
            <h3>{content.bookmarksTitle}</h3>
            {bookmarkedMantras.map(m => (
              <button key={m.id} className="sidebar-btn" onClick={() => setSelectedMantra(m)}>{lang === "hi" ? m.titleHi : m.title}</button>
            ))}
          </div>
        )}
      </aside>

      {/* Chat panel */}
      <div className="chat-panel">
        <div className="chat-header">
          <div className="icon-bubble"><Brain size={20} /></div>
          <div>
            <h1>{content.headerTitle}</h1>
            <p>{content.headerSubtitle}</p>
          </div>
        </div>

        <div className="messages-area">
          {messages.length === 0 && !loading && (
            <div className="welcome-msg">
              <div className="welcome-icon"><Sparkles size={28} /></div>
              <h2>{content.welcomeTitle}</h2>
              <p>{content.welcomeSubtitle}</p>
            </div>
          )}

          {messages.map((m, i) => m.role === "user" ? (
            <div key={i} className="msg-bubble user">{m.text}</div>
          ) : m.error ? (
            <div key={i} className="msg-bubble thinking">{content.apiError}</div>
          ) : (
            <GuidanceCard key={i} guidance={m.guidance} setSelectedMantra={setSelectedMantra} lang={lang} />
          ))}

          {loading && (
            <div className="msg-bubble thinking">
              <span className="dots"><span /><span /><span /></span>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <form className="chat-form" onSubmit={e => { e.preventDefault(); ask(); }}>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ask(); } }}
            placeholder={content.placeholder}
            rows={2}
          />
          <button className="chat-send" type="submit" disabled={loading || !input.trim()} aria-label={content.send}>
            <Send size={20} />
          </button>
        </form>
      </div>
    </div>
  );
}


function About({ lang }) {
  const aboutContent = {
    en: {
      eyebrow: "Our story",
      title: "About RigVani",
      subtitle: "A personal learning project for making Vedic wisdom easier to study and apply in everyday life.",
      missionTitle: "Mission",
      missionText: "Bring Sanskrit mantras, Hindu philosophy and reflective practice into a modern platform that feels peaceful, respectful and genuinely useful — for kids and adults alike.",
      philosophyTitle: "Philosophy",
      philosophyText: "Spiritual wisdom and psychological insight complement each other. One gives depth and perspective; the other provides practical tools for navigating daily life.",
      disclaimerTitle: "Important disclaimer",
      disclaimerText: "RigVani is educational. All guidance is reflective and suggestive — not prescriptive, not absolute. It is not a substitute for professional medical, mental health, legal or spiritual authority. For serious distress, please seek qualified help."
    },
    hi: {
      eyebrow: "हमारी कहानी",
      title: "रिगवानी के बारे में",
      subtitle: "वैदिक ज्ञान को अध्ययन और दैनिक जीवन में लागू करना आसान बनाने के लिए एक व्यक्तिगत शिक्षा परियोजना।",
      missionTitle: "मिशन",
      missionText: "संस्कृत मंत्र, हिंदू दर्शन और प्रतिबिंबात्मक अभ्यास को एक आधुनिक मंच में लाएं जो शांतिपूर्ण, सम्मानजनक और वास्तव में उपयोगी महसूस हो — बच्चों और वयस्कों दोनों के लिए।",
      philosophyTitle: "दर्शन",
      philosophyText: "आध्यात्मिक ज्ञान और मनोवैज्ञानिक अंतर्दृष्टि एक-दूसरे की पूरक हैं। एक गहराई और दृष्टिकोण देता है; दूसरा दैनिक जीवन को नेविगेट करने के लिए व्यावहारिक उपकरण प्रदान करता है।",
      disclaimerTitle: "महत्वपूर्ण अस्वीकरण",
      disclaimerText: "रिगवानी शैक्षिक है। सभी मार्गदर्शन प्रतिबिंबात्मक और सुझावात्मक है — निर्देशात्मक नहीं, पूर्ण नहीं। यह पेशेवर चिकित्सा, मानसिक स्वास्थ्य, कानूनी या आध्यात्मिक अधिकार का विकल्प नहीं है। गंभीर संकट के लिए, कृपया योग्य सहायता लें।"
    }
  };

  const content = aboutContent[lang];

  return (
    <section className="page container">
      <div className="page-head anim-fade-up">
        <span className="eyebrow">{content.eyebrow}</span>
        <h1>{content.title}</h1>
        <p>{content.subtitle}</p>
      </div>
      <div className="about-grid">
        <div className="card">
          <h2 style={{ marginBottom: 10 }}>{content.missionTitle}</h2>
          <p>{content.missionText}</p>
        </div>
        <div className="card">
          <h2 style={{ marginBottom: 10 }}>{content.philosophyTitle}</h2>
          <p>{content.philosophyText}</p>
        </div>
        <div className="card span-2 warning-card">
          <h2 style={{ marginBottom: 10 }}>{content.disclaimerTitle}</h2>
          <p>{content.disclaimerText}</p>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════
   APP SHELL
══════════════════════════════════════ */
function App() {
  const [page, setPage]     = useState("home");
  const [theme, setTheme]   = useState(() => localStorage.getItem("rv_theme") || "light");
  const [lang, setLang]     = useState("en");
  const [drawer, setDrawer] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  const [query, setQuery]   = useState("");
  const [selectedMantra, setSelectedMantra] = useState(null);
  const [bookmarks, setBookmarks] = useState(
    () => JSON.parse(localStorage.getItem("rv_bookmarks") || "[]")
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("rv_theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("rv_bookmarks", JSON.stringify(bookmarks));
  }, [bookmarks]);

  function navigate(p) { setPage(p); setDrawer(false); window.scrollTo({ top: 0, behavior: "smooth" }); }

  const bookmarkedMantras = mantras.filter(m => bookmarks.includes(m.id));
  const navItems = ["home", "mantras", "guidance", "about"];

  return (
    <>
      {/* NAV */}
      <header className="nav">
        <button className="brand" onClick={() => navigate("home")} aria-label="RigVani home">
          <span className="brand-mark">ॐ</span>
          <span>
            <strong><span>Rig</span>Vani</strong>
            <small>Ancient Wisdom</small>
          </span>
        </button>

        <nav className="nav-links" aria-label="Primary navigation">
          {navItems.map(item => (
            <button key={item} className={page === item ? "active" : ""} onClick={() => navigate(item)}>
              {item}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <div className="segmented" role="group" aria-label="Language">
            <button className={lang === "en" ? "active" : ""} onClick={() => setLang("en")}>EN</button>
            <button className={lang === "hi" ? "active" : ""} onClick={() => setLang("hi")}>हिं</button>
          </div>
          <button className="btn-icon" onClick={() => setTheme(t => t === "light" ? "dark" : "light")}
            aria-label="Toggle theme">
            {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
          </button>
          <button className="btn-icon mobile-menu-btn" onClick={() => setDrawer(true)} aria-label="Open menu">
            <Menu size={19} />
          </button>
        </div>
      </header>

      {/* DRAWER */}
      {drawer && (
        <div className="drawer-overlay" onClick={() => setDrawer(false)}>
          <nav className="drawer" onClick={e => e.stopPropagation()} aria-label="Mobile navigation">
            <div className="drawer-header">
              <strong style={{ fontSize: "1.05rem" }}>RigVani</strong>
              <button className="btn-icon" onClick={() => setDrawer(false)} aria-label="Close menu"><X size={18} /></button>
            </div>
            {navItems.map(item => (
              <button key={item} className={page === item ? "active" : ""} onClick={() => navigate(item)}>{item}</button>
            ))}
          </nav>
        </div>
      )}

      {/* MAIN */}
      <main>
        {page === "home"      && <Home navigate={navigate} setSelectedMantra={setSelectedMantra} lang={lang} />}
        {page === "mantras"   && (
          <Mantras activeCategory={activeCategory} setActiveCategory={setActiveCategory}
            query={query} setQuery={setQuery} setSelectedMantra={setSelectedMantra}
            bookmarks={bookmarks} setBookmarks={setBookmarks} lang={lang} />
        )}
        {page === "guidance"  && <Guidance bookmarkedMantras={bookmarkedMantras} setSelectedMantra={setSelectedMantra} lang={lang} />}
        {page === "about"     && <About lang={lang} />}
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <strong>RigVani</strong>
            <p>Educational and reflective spiritual content for personal learning.</p>
          </div>
          <p style={{ textAlign: "right" }}>Guidance is not a substitute for professional support.</p>
        </div>
      </footer>

      {/* MODAL */}
      {selectedMantra && (
        <MantraModal mantra={selectedMantra} close={() => setSelectedMantra(null)}
          bookmarked={bookmarks.includes(selectedMantra.id)}
          toggleBookmark={() =>
            setBookmarks(cur => cur.includes(selectedMantra.id)
              ? cur.filter(id => id !== selectedMantra.id)
              : [...cur, selectedMantra.id])}
          lang={lang} />
      )}
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
