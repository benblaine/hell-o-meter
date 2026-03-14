import { useState, useEffect, useRef, useCallback } from "react";

// ─── DATA ───────────────────────────────────────────────────────────────
const BEINGS = [
  { id: "mara", name: "Mara", title: "The Tempter", realm: "hell", icon: "🌑", color: "#ff1744", accent: "#b71c1c" },
  { id: "lucifer", name: "Lucifer", title: "The Fallen Light", realm: "hell", icon: "⭐", color: "#ff5722", accent: "#bf360c" },
  { id: "baron", name: "Baron Samedi", title: "Lord of the Dead", realm: "lower", icon: "💀", color: "#9c27b0", accent: "#4a148c" },
  { id: "charon", name: "Charon", title: "The Ferryman", realm: "lower", icon: "⛵", color: "#5c6bc0", accent: "#1a237e" },
  { id: "yama", name: "Yama", title: "Judge of the Dead", realm: "mid", icon: "⚖️", color: "#00897b", accent: "#004d40" },
  { id: "anubis", name: "Anubis", title: "Guardian of Scales", realm: "mid", icon: "🐺", color: "#ffd600", accent: "#f57f17" },
  { id: "thoth", name: "Thoth", title: "The Recorder", realm: "mid", icon: "📜", color: "#00acc1", accent: "#006064" },
  { id: "kali", name: "Kali", title: "Destroyer of Ego", realm: "upper", icon: "🔥", color: "#e91e63", accent: "#880e4f" },
  { id: "moses", name: "Moses", title: "The Liberator", realm: "upper", icon: "⛰️", color: "#8d6e63", accent: "#3e2723" },
  { id: "krishna", name: "Krishna", title: "The Divine Player", realm: "high", icon: "🪈", color: "#2196f3", accent: "#0d47a1" },
  { id: "muhammad", name: "Muhammad", title: "The Night Journeyer", realm: "high", icon: "🌙", color: "#26a69a", accent: "#00695c" },
  { id: "buddha", name: "The Buddha", title: "The Awakened One", realm: "high", icon: "🪷", color: "#ff9800", accent: "#e65100" },
  { id: "quanyin", name: "Quan Yin", title: "Ocean of Compassion", realm: "transcendent", icon: "🌊", color: "#e0e0e0", accent: "#9e9e9e" },
  { id: "metatron", name: "Metatron", title: "The Scribe of Light", realm: "transcendent", icon: "✡️", color: "#b388ff", accent: "#6200ea" },
  { id: "jesus", name: "Jesus", title: "The Redeemer", realm: "transcendent", icon: "✝️", color: "#ffffff", accent: "#ffd54f" },
];

const VIBRATION_LEVELS = [
  { min: 0, max: 15, label: "Perdition", color: "#ff1744", bg: "#1a0000", desc: "You are dwelling in spiritual darkness. Your attachments and patterns have trapped you in a cycle of suffering you may not even recognise." },
  { min: 16, max: 30, label: "The Pit", color: "#ff5722", bg: "#1a0800", desc: "You sense something is wrong but comfort keeps you paralysed. The familiar pain feels safer than the unknown liberation." },
  { min: 31, max: 45, label: "The Crossing", color: "#ff9800", bg: "#1a1000", desc: "You stand at a threshold. The old ways are losing their grip but the new path is not yet clear. This is where most souls stall." },
  { min: 46, max: 60, label: "The Weighing", color: "#ffc107", bg: "#1a1500", desc: "Your heart is being measured. There is genuine goodness here but also unresolved debts. Honesty with yourself is the only currency." },
  { min: 61, max: 75, label: "The Ascent", color: "#8bc34a", bg: "#0a1a00", desc: "You are climbing. Your vibration carries real light. But beware spiritual pride — it is the last and most cunning trap." },
  { min: 76, max: 90, label: "The Illumination", color: "#00e5ff", bg: "#001a1a", desc: "You vibrate at a frequency few sustain. Compassion, presence, and purpose are aligned. The work now is to hold this — and serve." },
  { min: 91, max: 100, label: "Transcendence", color: "#ffffff", bg: "#0a0a1a", desc: "You have touched something beyond the meter's reach. But remember — the highest vibration is not escape from the world. It is full presence within it." },
];

const QUESTIONS = [
  {
    id: 1,
    being: "anubis",
    text: "I place your heart on the scale. Answer honestly: when you are alone with your thoughts at 3am, what dominates?",
    options: [
      { text: "Regret and things I should have done differently", score: 15 },
      { text: "Anxiety about what's coming next", score: 30 },
      { text: "Replaying conversations and interactions", score: 45 },
      { text: "Plans and ideas I'm excited about", score: 70 },
      { text: "A kind of quiet stillness", score: 90 },
    ],
  },
  {
    id: 2,
    being: "mara",
    text: "I know your distractions. Which of these hooks has the deepest hold on you right now?",
    options: [
      { text: "My phone — endless scrolling, content, noise", score: 20 },
      { text: "A substance — alcohol, food, something I use to numb", score: 15 },
      { text: "A person — someone I'm obsessed with or angry at", score: 25 },
      { text: "Achievement — I can't stop performing and proving", score: 40 },
      { text: "Honestly, none of these have a serious grip on me right now", score: 85 },
    ],
  },
  {
    id: 3,
    being: "jesus",
    text: "Think of the person who has hurt you most. What lives in you when you think of them?",
    options: [
      { text: "Rage. I want them to suffer what I suffered.", score: 10 },
      { text: "Bitterness. I carry it like a weight.", score: 25 },
      { text: "Sadness. I wish things were different.", score: 50 },
      { text: "Understanding. I see why they did what they did.", score: 75 },
      { text: "Genuine forgiveness. I've let it go.", score: 95 },
    ],
  },
  {
    id: 4,
    being: "buddha",
    text: "How attached are you to your own identity — your name, your story, your reputation?",
    options: [
      { text: "It's everything. Without it I'm nothing.", score: 15 },
      { text: "Very attached. I've built it carefully.", score: 30 },
      { text: "I hold it but I know it's not the whole truth.", score: 55 },
      { text: "Loosely. I play the role but don't believe it fully.", score: 75 },
      { text: "I could let it all go tomorrow.", score: 95 },
    ],
  },
  {
    id: 5,
    being: "kali",
    text: "I destroy what no longer serves. What in your life needs to die but you refuse to kill it?",
    options: [
      { text: "A relationship that drains me", score: 30 },
      { text: "A job or path I've outgrown", score: 40 },
      { text: "A version of myself I keep performing", score: 50 },
      { text: "A belief about the world that no longer holds", score: 65 },
      { text: "Nothing. I've been pruning.", score: 80 },
    ],
  },
  {
    id: 6,
    being: "baron",
    text: "You will die. Not metaphorically. Your body will stop. Does that feel real to you right now?",
    options: [
      { text: "I don't think about it. Ever.", score: 15 },
      { text: "It terrifies me when I let it in.", score: 30 },
      { text: "I know it intellectually but it doesn't feel real.", score: 45 },
      { text: "Yes. And it changes how I live.", score: 75 },
      { text: "It's the most liberating truth I know.", score: 95 },
    ],
  },
  {
    id: 7,
    being: "krishna",
    text: "Life is a game. How are you playing?",
    options: [
      { text: "I'm not playing. I'm surviving.", score: 15 },
      { text: "I'm playing to win — status, money, power.", score: 30 },
      { text: "I'm playing but I'm exhausted by the rules.", score: 40 },
      { text: "I'm playing with curiosity — trying things, exploring.", score: 70 },
      { text: "I'm playing with joy. The outcome doesn't matter.", score: 90 },
    ],
  },
  {
    id: 8,
    being: "moses",
    text: "What is your relationship with truth? Not philosophical truth — practical, daily truth.",
    options: [
      { text: "I lie regularly to protect myself.", score: 10 },
      { text: "I bend the truth when it's convenient.", score: 25 },
      { text: "I'm mostly honest but I avoid hard conversations.", score: 45 },
      { text: "I tell the truth even when it costs me.", score: 75 },
      { text: "Truth is my default. Deception feels physically wrong.", score: 90 },
    ],
  },
  {
    id: 9,
    being: "quanyin",
    text: "When you see someone suffering — a stranger, on the street — what happens inside you?",
    options: [
      { text: "I look away. I have my own problems.", score: 15 },
      { text: "I feel uncomfortable and move on quickly.", score: 30 },
      { text: "I feel something but I don't act on it.", score: 45 },
      { text: "I feel it deeply and I try to help when I can.", score: 75 },
      { text: "Their suffering and mine are not separate.", score: 95 },
    ],
  },
  {
    id: 10,
    being: "lucifer",
    text: "Let me ask what the others won't. Do you actually want to be saved? Or do you enjoy this?",
    options: [
      { text: "…I think part of me enjoys the suffering.", score: 10 },
      { text: "I want to be saved but I don't believe I can be.", score: 25 },
      { text: "I want change but I keep choosing comfort.", score: 40 },
      { text: "I'm actively working on my liberation.", score: 70 },
      { text: "I don't need saving. I need to keep waking up.", score: 90 },
    ],
  },
  {
    id: 11,
    being: "muhammad",
    text: "How do you spend the first hour after you wake?",
    options: [
      { text: "Phone. Immediately. News, feeds, messages.", score: 15 },
      { text: "Dread. Slow start. Avoiding the day.", score: 20 },
      { text: "Routine — coffee, shower, autopilot.", score: 40 },
      { text: "Some form of practice — movement, prayer, journaling.", score: 75 },
      { text: "Gratitude. Presence. Intention for the day.", score: 90 },
    ],
  },
  {
    id: 12,
    being: "thoth",
    text: "I record all things. If I opened the book of your last seven days, what pattern would I see?",
    options: [
      { text: "Chaos. Reaction. No real direction.", score: 15 },
      { text: "Distraction punctuated by bursts of productivity.", score: 30 },
      { text: "A rhythm, but one driven by obligation not choice.", score: 45 },
      { text: "Purposeful days with some wasted time.", score: 65 },
      { text: "Alignment. Most hours match what I say matters to me.", score: 90 },
    ],
  },
];

const GUIDANCE = {
  perdition: {
    being: "jesus",
    title: "A Word from the Depths",
    text: "You are not beyond reach. I went to the lowest place and returned. The fact that you are here, measuring, means the light hasn't gone out. Your one task: tell one truth today. One honest thing to yourself or another person. That is the first step out. Not transformation — just one honest breath.",
    practice: "Today, speak one truth you have been avoiding. Not to fix anything. Just to break the silence.",
  },
  pit: {
    being: "baron",
    title: "The Dead Man's Advice",
    text: "Listen, friend. You're half-alive and you know it. I see the living dead every day and you're flirting with membership. But here's my secret: death is not the enemy. This numb sleepwalking — that's the enemy. Wake up. Feel something. Even if it hurts.",
    practice: "Put your phone in a drawer for two hours today. Sit with whatever comes up. The discomfort is the cure beginning.",
  },
  crossing: {
    being: "charon",
    title: "At the River's Edge",
    text: "You're at my river. Most people stand here for years — one foot on each bank, going nowhere. The fare is simple: let go of one thing that belongs to the shore you're leaving. You know what it is. You've known for months.",
    practice: "Name the one thing you need to release. Write it down. You don't have to act today — but name it. Naming is the coin.",
  },
  weighing: {
    being: "anubis",
    title: "The Scale Speaks",
    text: "Your heart is neither heavy nor light — it's in motion. This is good. The weighing is not a pass-fail examination. It is a calibration. Where your heart is heavy, tend to it. Where it is light, trust it. The feather of Ma'at is not perfection — it is alignment with what is true.",
    practice: "Make one amend this week. Not a grand gesture — a small, honest repair of something you broke or neglected.",
  },
  ascent: {
    being: "krishna",
    title: "The Player's Counsel",
    text: "You are climbing well. But I notice you are climbing with effort, with seriousness, with the grim determination of someone proving something. Can you climb and laugh? Can you ascend without making ascension your new ego? The highest frequency is play, not performance.",
    practice: "Do something today purely for the joy of it. Not for growth. Not for improvement. For delight.",
  },
  illumination: {
    being: "quanyin",
    title: "A Gentle Reminder",
    text: "You carry real light. I see it. But light creates shadow, and the brighter you become, the more your remaining shadows will sharpen. Do not be alarmed when old darkness visits — it comes because you are strong enough now to face it. Stay soft. Compassion is not a station you arrive at. It is a practice you recommit to every morning.",
    practice: "Find someone who is struggling and simply be present with them. Don't fix. Don't teach. Just witness.",
  },
  transcendence: {
    being: "buddha",
    title: "\u2026",
    text: "You already know that the meter cannot measure what you are. You came here not for yourself but to understand the question. The highest vibration is not an escape from suffering but a full presence within it. Go back down the mountain. There are people at every level of this meter who need what you carry. That is the only instruction.",
    practice: "Serve someone today without them knowing it was you.",
  },
};

// ─── STYLES ─────────────────────────────────────────────────────────────
const fonts = `@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700;900&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=JetBrains+Mono:wght@300;400&display=swap');`;

// ─── COMPONENTS ─────────────────────────────────────────────────────────

const Particle = ({ delay, x }) => (
  <div style={{
    position: "absolute",
    width: 2,
    height: 2,
    borderRadius: "50%",
    background: "rgba(255,255,255,0.3)",
    left: `${x}%`,
    bottom: "-5%",
    animation: `floatUp ${8 + Math.random() * 6}s linear ${delay}s infinite`,
    opacity: 0,
  }} />
);

const PulseRing = ({ color, size, delay }) => (
  <div style={{
    position: "absolute",
    width: size,
    height: size,
    borderRadius: "50%",
    border: `1px solid ${color}`,
    opacity: 0,
    animation: `pulseRing 3s ease-out ${delay}s infinite`,
  }} />
);

export default function HellOMeter() {
  const [phase, setPhase] = useState("intro");
  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState([]);
  const [vibration, setVibration] = useState(0);
  const [displayVibration, setDisplayVibration] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [fadeState, setFadeState] = useState("in");
  const [meterAnimating, setMeterAnimating] = useState(false);
  const [showGuidanceDetail, setShowGuidanceDetail] = useState(false);

  const getLevel = (v) => VIBRATION_LEVELS.find(l => v >= l.min && v <= l.max) || VIBRATION_LEVELS[0];
  const getBeing = (id) => BEINGS.find(b => b.id === id);

  useEffect(() => {
    if (phase === "result" || phase === "guidance") {
      setMeterAnimating(true);
      let current = 0;
      const target = vibration;
      const step = () => {
        current += (target - current) * 0.04;
        if (Math.abs(current - target) < 0.5) {
          setDisplayVibration(target);
          return;
        }
        setDisplayVibration(Math.round(current));
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  }, [phase, vibration]);

  const transition = (callback) => {
    setFadeState("out");
    setTimeout(() => {
      callback();
      setFadeState("in");
    }, 500);
  };

  const startGame = () => {
    transition(() => {
      setPhase("question");
      setCurrentQ(0);
      setScores([]);
    });
  };

  const answerQuestion = (score) => {
    setSelectedOption(score);
    setTimeout(() => {
      const newScores = [...scores, score];
      setScores(newScores);
      setSelectedOption(null);

      if (currentQ < QUESTIONS.length - 1) {
        transition(() => setCurrentQ(currentQ + 1));
      } else {
        const avg = Math.round(newScores.reduce((a, b) => a + b, 0) / newScores.length);
        setVibration(avg);
        transition(() => setPhase("calculating"));
        setTimeout(() => {
          transition(() => setPhase("result"));
        }, 3500);
      }
    }, 600);
  };

  const getGuidanceKey = (v) => {
    if (v <= 15) return "perdition";
    if (v <= 30) return "pit";
    if (v <= 45) return "crossing";
    if (v <= 60) return "weighing";
    if (v <= 75) return "ascent";
    if (v <= 90) return "illumination";
    return "transcendence";
  };

  const level = getLevel(displayVibration || vibration);

  return (
    <div style={{
      minHeight: "100vh",
      background: phase === "result" || phase === "guidance" ? level.bg : "#0a0a0f",
      color: "#e0e0e0",
      fontFamily: "'Cormorant Garamond', Georgia, serif",
      transition: "background 2s ease",
      overflow: "hidden",
      position: "relative",
    }}>
      <style>{fonts}{`
        @keyframes floatUp { 0% { transform: translateY(0) scale(1); opacity: 0; } 10% { opacity: 0.4; } 90% { opacity: 0.1; } 100% { transform: translateY(-110vh) scale(0); opacity: 0; } }
        @keyframes pulseRing { 0% { transform: scale(0.8); opacity: 0.6; } 100% { transform: scale(2.5); opacity: 0; } }
        @keyframes breathe { 0%, 100% { opacity: 0.6; } 50% { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes glowPulse { 0%, 100% { box-shadow: 0 0 20px rgba(255,255,255,0.05); } 50% { box-shadow: 0 0 40px rgba(255,255,255,0.1); } }
        @keyframes meterScan { 0% { top: 0%; } 100% { top: 100%; } }
        @keyframes calcPulse { 0%, 100% { transform: scale(1); opacity: 0.4; } 50% { transform: scale(1.1); opacity: 0.8; } }
        .fade-in { animation: fadeIn 0.8s ease forwards; }
        .fade-out { opacity: 0; transition: opacity 0.5s ease; }
        .option-btn { display: block; width: 100%; padding: 16px 20px; margin-bottom: 10px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; color: #ccc; font-family: 'Cormorant Garamond', Georgia, serif; font-size: 17px; text-align: left; cursor: pointer; transition: all 0.3s ease; line-height: 1.4; }
        .option-btn:hover { background: rgba(255,255,255,0.07); border-color: rgba(255,255,255,0.2); color: #fff; transform: translateX(4px); }
        .option-selected { background: rgba(255,255,255,0.12) !important; border-color: rgba(255,255,255,0.3) !important; color: #fff !important; }
      `}</style>

      {/* Particles */}
      {Array.from({ length: 30 }).map((_, i) => (
        <Particle key={i} delay={i * 0.5} x={Math.random() * 100} />
      ))}

      <div style={{
        maxWidth: 560,
        margin: "0 auto",
        padding: "40px 24px",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        position: "relative",
        zIndex: 1,
      }} className={fadeState === "in" ? "fade-in" : "fade-out"}>

        {/* ─── INTRO ─── */}
        {phase === "intro" && (
          <div style={{ textAlign: "center" }}>
            <div style={{ position: "relative", display: "inline-block", marginBottom: 32 }}>
              <div style={{
                width: 120, height: 120,
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(255,23,68,0.3) 0%, transparent 70%)",
                display: "flex", alignItems: "center", justifyContent: "center",
                margin: "0 auto",
                animation: "breathe 4s ease infinite",
              }}>
                <div style={{
                  width: 80, height: 80,
                  borderRadius: "50%",
                  background: "radial-gradient(circle, rgba(255,23,68,0.6) 0%, rgba(255,23,68,0.1) 60%, transparent 100%)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <span style={{ fontSize: 36 }}>🔥</span>
                </div>
              </div>
              <PulseRing color="rgba(255,23,68,0.3)" size={160} delay={0} />
              <PulseRing color="rgba(255,23,68,0.2)" size={200} delay={1} />
              <PulseRing color="rgba(255,23,68,0.1)" size={240} delay={2} />
            </div>

            <h1 style={{
              fontFamily: "'Cinzel', serif",
              fontSize: 42,
              fontWeight: 900,
              letterSpacing: 6,
              marginBottom: 8,
              background: "linear-gradient(180deg, #fff 30%, #ff1744 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>
              HELL-O-METER
            </h1>
            <p style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11,
              letterSpacing: 4,
              color: "#666",
              textTransform: "uppercase",
              marginBottom: 40,
            }}>
              Spiritual Vibration Assessment
            </p>
            <p style={{
              fontSize: 20,
              lineHeight: 1.7,
              color: "#999",
              fontStyle: "italic",
              maxWidth: 420,
              margin: "0 auto 16px",
            }}>
              Twelve beings from across the traditions will ask you twelve questions.
            </p>
            <p style={{
              fontSize: 18,
              lineHeight: 1.7,
              color: "#777",
              maxWidth: 420,
              margin: "0 auto 48px",
            }}>
              They will measure your vibration — how close you are to hell, and how close to liberation. Answer honestly. They already know.
            </p>
            <button
              onClick={startGame}
              style={{
                padding: "18px 48px",
                background: "transparent",
                border: "1px solid rgba(255,23,68,0.4)",
                borderRadius: 60,
                color: "#ff1744",
                fontFamily: "'Cinzel', serif",
                fontSize: 16,
                letterSpacing: 3,
                cursor: "pointer",
                transition: "all 0.4s ease",
                animation: "glowPulse 3s ease infinite",
              }}
              onMouseEnter={e => {
                e.target.style.background = "rgba(255,23,68,0.1)";
                e.target.style.borderColor = "rgba(255,23,68,0.7)";
              }}
              onMouseLeave={e => {
                e.target.style.background = "transparent";
                e.target.style.borderColor = "rgba(255,23,68,0.4)";
              }}
            >
              BEGIN
            </button>
            <p style={{
              fontSize: 12,
              color: "#444",
              marginTop: 24,
              fontFamily: "'JetBrains Mono', monospace",
            }}>
              ☠ Memento mori
            </p>
          </div>
        )}

        {/* ─── QUESTION ─── */}
        {phase === "question" && (
          <div>
            {/* Progress */}
            <div style={{ marginBottom: 40 }}>
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 12,
              }}>
                <span style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11,
                  color: "#555",
                  letterSpacing: 2,
                }}>
                  QUESTION {currentQ + 1} OF {QUESTIONS.length}
                </span>
                <span style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11,
                  color: "#555",
                }}>
                  {Math.round(((currentQ) / QUESTIONS.length) * 100)}%
                </span>
              </div>
              <div style={{
                height: 2,
                background: "rgba(255,255,255,0.06)",
                borderRadius: 1,
                overflow: "hidden",
              }}>
                <div style={{
                  height: "100%",
                  width: `${((currentQ) / QUESTIONS.length) * 100}%`,
                  background: "linear-gradient(90deg, #ff1744, #ff9800)",
                  transition: "width 0.6s ease",
                  borderRadius: 1,
                }} />
              </div>
            </div>

            {/* Being identity */}
            {(() => {
              const q = QUESTIONS[currentQ];
              const being = getBeing(q.being);
              return (
                <div style={{ animation: "slideUp 0.6s ease" }}>
                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    marginBottom: 28,
                  }}>
                    <div style={{
                      width: 48, height: 48,
                      borderRadius: "50%",
                      background: `radial-gradient(circle, ${being.color}33 0%, transparent 70%)`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 24,
                      border: `1px solid ${being.color}44`,
                    }}>
                      {being.icon}
                    </div>
                    <div>
                      <div style={{
                        fontFamily: "'Cinzel', serif",
                        fontSize: 16,
                        fontWeight: 700,
                        color: being.color,
                        letterSpacing: 2,
                      }}>
                        {being.name}
                      </div>
                      <div style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 10,
                        color: "#555",
                        letterSpacing: 1,
                      }}>
                        {being.title}
                      </div>
                    </div>
                  </div>

                  {/* Question text */}
                  <p style={{
                    fontSize: 22,
                    lineHeight: 1.6,
                    fontStyle: "italic",
                    color: "#ddd",
                    marginBottom: 36,
                    fontWeight: 300,
                  }}>
                    &ldquo;{q.text}&rdquo;
                  </p>

                  {/* Options */}
                  <div>
                    {q.options.map((opt, i) => (
                      <button
                        key={i}
                        className={`option-btn ${selectedOption === opt.score ? 'option-selected' : ''}`}
                        onClick={() => answerQuestion(opt.score)}
                        disabled={selectedOption !== null}
                        style={{
                          animation: `slideUp 0.4s ease ${0.1 + i * 0.08}s both`,
                          opacity: selectedOption !== null && selectedOption !== opt.score ? 0.3 : undefined,
                        }}
                      >
                        <span style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: 10,
                          color: "#555",
                          marginRight: 12,
                        }}>
                          {String.fromCharCode(65 + i)}
                        </span>
                        {opt.text}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* ─── CALCULATING ─── */}
        {phase === "calculating" && (
          <div style={{ textAlign: "center" }}>
            <div style={{
              width: 160, height: 160,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)",
              margin: "0 auto 40px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              animation: "calcPulse 2s ease infinite",
              position: "relative",
            }}>
              <div style={{
                width: 100, height: 100,
                borderRadius: "50%",
                border: "1px solid rgba(255,255,255,0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>
                <span style={{ fontSize: 40 }}>⚖️</span>
              </div>
              <PulseRing color="rgba(255,255,255,0.15)" size={200} delay={0} />
              <PulseRing color="rgba(255,255,255,0.1)" size={250} delay={0.5} />
            </div>
            <p style={{
              fontFamily: "'Cinzel', serif",
              fontSize: 18,
              letterSpacing: 4,
              color: "#888",
              animation: "breathe 2s ease infinite",
            }}>
              THE COMMITTEE DELIBERATES
            </p>
            <p style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11,
              color: "#444",
              marginTop: 16,
            }}>
              Weighing your heart against the feather of truth...
            </p>
          </div>
        )}

        {/* ─── RESULT ─── */}
        {phase === "result" && (
          <div style={{ textAlign: "center" }}>
            <div style={{ marginBottom: 8 }}>
              <span style={{
                fontFamily: "'Cinzel', serif",
                fontSize: 96,
                fontWeight: 900,
                color: level.color,
                textShadow: `0 0 60px ${level.color}44`,
                lineHeight: 1,
              }}>
                {displayVibration}
              </span>
            </div>
            <p style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 10,
              letterSpacing: 4,
              color: "#666",
              marginBottom: 4,
            }}>
              VIBRATION FREQUENCY
            </p>

            <h2 style={{
              fontFamily: "'Cinzel', serif",
              fontSize: 28,
              fontWeight: 700,
              color: level.color,
              letterSpacing: 6,
              marginBottom: 32,
              marginTop: 16,
            }}>
              {level.label.toUpperCase()}
            </h2>

            <div style={{
              width: "100%",
              height: 6,
              background: "rgba(255,255,255,0.06)",
              borderRadius: 3,
              overflow: "hidden",
              marginBottom: 16,
              position: "relative",
            }}>
              <div style={{
                height: "100%",
                width: `${displayVibration}%`,
                background: `linear-gradient(90deg, #ff1744, #ff9800, #ffc107, #8bc34a, #00e5ff, #fff)`,
                borderRadius: 3,
                transition: "width 0.1s linear",
                position: "relative",
              }}>
                <div style={{
                  position: "absolute",
                  right: 0,
                  top: -4,
                  width: 14,
                  height: 14,
                  borderRadius: "50%",
                  background: level.color,
                  boxShadow: `0 0 12px ${level.color}88`,
                }} />
              </div>
            </div>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 9,
              color: "#444",
              marginBottom: 40,
            }}>
              <span>PERDITION</span>
              <span>TRANSCENDENCE</span>
            </div>

            <p style={{
              fontSize: 18,
              lineHeight: 1.7,
              color: "#aaa",
              fontStyle: "italic",
              maxWidth: 440,
              margin: "0 auto 48px",
              animation: "fadeIn 1.5s ease",
            }}>
              {level.desc}
            </p>

            <button
              onClick={() => transition(() => setPhase("guidance"))}
              style={{
                padding: "16px 40px",
                background: "transparent",
                border: `1px solid ${level.color}55`,
                borderRadius: 60,
                color: level.color,
                fontFamily: "'Cinzel', serif",
                fontSize: 14,
                letterSpacing: 3,
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={e => {
                e.target.style.background = `${level.color}11`;
                e.target.style.borderColor = `${level.color}99`;
              }}
              onMouseLeave={e => {
                e.target.style.background = "transparent";
                e.target.style.borderColor = `${level.color}55`;
              }}
            >
              RECEIVE GUIDANCE
            </button>
          </div>
        )}

        {/* ─── GUIDANCE ─── */}
        {phase === "guidance" && (() => {
          const key = getGuidanceKey(vibration);
          const g = GUIDANCE[key];
          const being = getBeing(g.being);
          return (
            <div>
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                marginBottom: 32,
                animation: "slideUp 0.6s ease",
              }}>
                <div style={{
                  width: 56, height: 56,
                  borderRadius: "50%",
                  background: `radial-gradient(circle, ${being.color}33 0%, transparent 70%)`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 28,
                  border: `1px solid ${being.color}44`,
                }}>
                  {being.icon}
                </div>
                <div>
                  <div style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: 18,
                    fontWeight: 700,
                    color: being.color,
                    letterSpacing: 2,
                  }}>
                    {being.name}
                  </div>
                  <div style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 10,
                    color: "#555",
                    letterSpacing: 1,
                  }}>
                    {being.title} &bull; YOUR GUIDE
                  </div>
                </div>
              </div>

              <div style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                padding: "16px 20px",
                background: "rgba(255,255,255,0.03)",
                borderRadius: 12,
                border: "1px solid rgba(255,255,255,0.06)",
                marginBottom: 32,
                animation: "slideUp 0.6s ease 0.1s both",
              }}>
                <span style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: 32,
                  fontWeight: 900,
                  color: level.color,
                }}>
                  {vibration}
                </span>
                <div>
                  <div style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: 14,
                    color: level.color,
                    letterSpacing: 2,
                  }}>
                    {level.label.toUpperCase()}
                  </div>
                  <div style={{
                    height: 3,
                    width: 120,
                    background: "rgba(255,255,255,0.06)",
                    borderRadius: 2,
                    marginTop: 6,
                  }}>
                    <div style={{
                      height: "100%",
                      width: `${vibration}%`,
                      background: `linear-gradient(90deg, #ff1744, ${level.color})`,
                      borderRadius: 2,
                    }} />
                  </div>
                </div>
              </div>

              <h3 style={{
                fontFamily: "'Cinzel', serif",
                fontSize: 22,
                fontWeight: 700,
                color: "#ddd",
                marginBottom: 24,
                letterSpacing: 2,
                animation: "slideUp 0.6s ease 0.2s both",
              }}>
                {g.title}
              </h3>

              <p style={{
                fontSize: 18,
                lineHeight: 1.8,
                color: "#bbb",
                fontStyle: "italic",
                marginBottom: 32,
                animation: "slideUp 0.6s ease 0.3s both",
              }}>
                {g.text}
              </p>

              <div
                onClick={() => setShowGuidanceDetail(!showGuidanceDetail)}
                style={{
                  padding: "20px 24px",
                  background: `linear-gradient(135deg, ${level.color}11, transparent)`,
                  borderRadius: 16,
                  border: `1px solid ${level.color}33`,
                  cursor: "pointer",
                  animation: "slideUp 0.6s ease 0.4s both",
                  transition: "all 0.3s ease",
                }}
              >
                <div style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 10,
                  letterSpacing: 3,
                  color: level.color,
                  marginBottom: 12,
                }}>
                  ✦ YOUR PRACTICE
                </div>
                <p style={{
                  fontSize: 17,
                  lineHeight: 1.6,
                  color: "#ddd",
                  margin: 0,
                }}>
                  {g.practice}
                </p>
              </div>

              <div style={{
                textAlign: "center",
                marginTop: 48,
                animation: "slideUp 0.6s ease 0.5s both",
              }}>
                <button
                  onClick={() => transition(() => {
                    setPhase("intro");
                    setCurrentQ(0);
                    setScores([]);
                    setVibration(0);
                    setDisplayVibration(0);
                    setShowGuidanceDetail(false);
                  })}
                  style={{
                    padding: "14px 36px",
                    background: "transparent",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 60,
                    color: "#666",
                    fontFamily: "'Cinzel', serif",
                    fontSize: 12,
                    letterSpacing: 3,
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={e => {
                    e.target.style.borderColor = "rgba(255,255,255,0.3)";
                    e.target.style.color = "#aaa";
                  }}
                  onMouseLeave={e => {
                    e.target.style.borderColor = "rgba(255,255,255,0.1)";
                    e.target.style.color = "#666";
                  }}
                >
                  MEASURE AGAIN
                </button>
                <p style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 10,
                  color: "#333",
                  marginTop: 16,
                }}>
                  The meter is always running.
                </p>
              </div>
            </div>
          );
        })()}

      </div>
    </div>
  );
}
