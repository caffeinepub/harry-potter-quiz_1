import { Star, Volume2, VolumeX } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

// ── Quiz Data ────────────────────────────────────────────────────────────────
const questions = [
  {
    q: "What is the name of Harry Potter's owl?",
    options: ["Hedwig", "Errol", "Pigwidgeon", "Fawkes"],
    answer: 0,
  },
  {
    q: "Which house does Harry Potter belong to?",
    options: ["Slytherin", "Ravenclaw", "Hufflepuff", "Gryffindor"],
    answer: 3,
  },
  {
    q: "What is the spell to disarm an opponent?",
    options: ["Stupefy", "Expelliarmus", "Lumos", "Accio"],
    answer: 1,
  },
  {
    q: "Who is the Half-Blood Prince?",
    options: [
      "Albus Dumbledore",
      "Tom Riddle",
      "Severus Snape",
      "Sirius Black",
    ],
    answer: 2,
  },
  {
    q: "What position does Harry play in Quidditch?",
    options: ["Keeper", "Beater", "Chaser", "Seeker"],
    answer: 3,
  },
  {
    q: "What is the core of Harry's wand?",
    options: [
      "Dragon heartstring",
      "Unicorn hair",
      "Phoenix feather",
      "Veela hair",
    ],
    answer: 2,
  },
  {
    q: "Which creature guards the entrance to Dumbledore's office?",
    options: ["Hippogriff", "Phoenix", "Gargoyle", "Basilisk"],
    answer: 2,
  },
  {
    q: "What does the spell 'Lumos' do?",
    options: [
      "Opens locks",
      "Produces light",
      "Causes levitation",
      "Creates fire",
    ],
    answer: 1,
  },
  {
    q: "Who created the Marauder's Map?",
    options: [
      "Fred and George Weasley",
      "Dumbledore and McGonagall",
      "Moony, Wormtail, Padfoot and Prongs",
      "The Hogwarts founders",
    ],
    answer: 2,
  },
  {
    q: "What is a Muggle?",
    options: [
      "A magical creature",
      "A non-magical person",
      "A dark wizard",
      "A type of spell",
    ],
    answer: 1,
  },
  {
    q: "Which magical creature is a large serpent that can kill with its gaze?",
    options: ["Hungarian Horntail", "Hippogriff", "Basilisk", "Manticore"],
    answer: 2,
  },
  {
    q: "What is the name of the wizarding bank?",
    options: [
      "Gringotts",
      "Goblins National",
      "Midas Bank",
      "Vaults of Hogwarts",
    ],
    answer: 0,
  },
  {
    q: "Who is Lord Voldemort's snake?",
    options: ["Norbert", "Nagini", "Basilisk", "Fluffy"],
    answer: 1,
  },
  {
    q: "What does 'Expecto Patronum' conjure?",
    options: [
      "A shield",
      "A Patronus (spirit guardian)",
      "A curse",
      "A Horcrux",
    ],
    answer: 1,
  },
  {
    q: "How many Horcruxes did Voldemort create?",
    options: ["5", "6", "7", "8"],
    answer: 2,
  },
  {
    q: "What is the name of the Weasley family home?",
    options: ["The Burrow", "Shell Cottage", "Grimmauld Place", "The Hollow"],
    answer: 0,
  },
  {
    q: "Which subject does Professor Trelawney teach?",
    options: [
      "Potions",
      "Defense Against the Dark Arts",
      "Divination",
      "Transfiguration",
    ],
    answer: 2,
  },
  {
    q: "What form does Harry's Patronus take?",
    options: ["A wolf", "A stag", "An otter", "A doe"],
    answer: 1,
  },
  {
    q: "What is the platform number for the Hogwarts Express?",
    options: ["7\u00be", "9\u00be", "10\u00bd", "8\u00be"],
    answer: 1,
  },
  {
    q: "Who is the author of 'Fantastic Beasts and Where to Find Them' in the wizarding world?",
    options: [
      "Albus Dumbledore",
      "Gilderoy Lockhart",
      "Newt Scamander",
      "Bathilda Bagshot",
    ],
    answer: 2,
  },
];

// ── House Result ─────────────────────────────────────────────────────────────
function getResult(score: number): {
  house: string;
  message: string;
  color: string;
  emoji: string;
} {
  if (score <= 5)
    return {
      house: "Squib",
      message:
        "Perhaps the magical world isn't for you... yet. Keep studying your spells!",
      color: "#9ca3af",
      emoji: "📚",
    };
  if (score <= 10)
    return {
      house: "Hufflepuff",
      message:
        "Loyal and hardworking, you show great promise! The Sorting Hat is proud.",
      color: "#f59e0b",
      emoji: "🦡",
    };
  if (score <= 14)
    return {
      house: "Ravenclaw",
      message:
        "Wit and wisdom beyond your years! Rowena herself would be impressed.",
      color: "#3b82f6",
      emoji: "🦅",
    };
  if (score <= 17)
    return {
      house: "Gryffindor",
      message:
        "Brave and daring, a true Gryffindor! You would have made the Golden Trio proud.",
      color: "#dc2626",
      emoji: "🦁",
    };
  return {
    house: "Slytherin",
    message:
      "Cunning and ambitious \u2014 you rival even Voldemort's knowledge!",
    color: "#16a34a",
    emoji: "🐍",
  };
}

// ── Stable star/sparkle data (module-level, not re-generated on each render) ──
const STARS = Array.from({ length: 70 }, (_, i) => ({
  id: i,
  x: (i * 17 + 13) % 100,
  y: (i * 23 + 7) % 100,
  size: (i % 3) + 1,
  duration: 3 + (i % 5),
  delay: i % 6,
}));

const SPARKLES = Array.from({ length: 15 }, (_, i) => ({
  id: i,
  x: (i * 29 + 5) % 100,
  y: (i * 41 + 11) % 100,
  floatDuration: 4 + (i % 4),
  floatDelay: i % 5,
  fontSize: 8 + (i % 10),
}));

const STAR_INDICES = [0, 1, 2, 3, 4] as const;

// ── Floating Stars ────────────────────────────────────────────────────────────
function FloatingStars() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {STARS.map((star) => (
        <div
          key={star.id}
          className="star"
          style={
            {
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              "--duration": `${star.duration}s`,
              "--delay": `${star.delay}s`,
            } as React.CSSProperties
          }
        />
      ))}
      {SPARKLES.map((sp) => (
        <div
          key={sp.id}
          style={{
            position: "absolute",
            left: `${sp.x}%`,
            top: `${sp.y}%`,
            color: "#d4af37",
            opacity: 0.3,
            animation: `float-up ${sp.floatDuration}s ease-in-out infinite`,
            animationDelay: `${sp.floatDelay}s`,
            fontSize: `${sp.fontSize}px`,
          }}
        >
          \u2726
        </div>
      ))}
    </div>
  );
}

// ── Audio Player ──────────────────────────────────────────────────────────────
function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [muted, setMuted] = useState(false);
  const [started, setStarted] = useState(false);

  const tryPlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || started) return;
    try {
      audio.volume = 0.3;
      await audio.play();
      setStarted(true);
    } catch {
      // Autoplay blocked — will play on first interaction
    }
  }, [started]);

  useEffect(() => {
    tryPlay();
    const handleInteraction = () => {
      if (!started) tryPlay();
    };
    window.addEventListener("click", handleInteraction, { once: true });
    return () => window.removeEventListener("click", handleInteraction);
  }, [tryPlay, started]);

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!started) {
      audio.volume = 0.3;
      audio.play().catch(() => {});
      setStarted(true);
      setMuted(false);
    } else {
      audio.muted = !audio.muted;
      setMuted(audio.muted);
    }
  };

  return (
    <>
      {/* biome-ignore lint/a11y/useMediaCaption: background ambient music, no caption needed */}
      <audio ref={audioRef} src="/assets/music.mp3" loop preload="auto" />
      <motion.button
        data-ocid="audio.toggle"
        onClick={toggleMute}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed top-4 right-4 z-50 w-12 h-12 rounded-full flex items-center justify-center"
        style={{
          background: "rgba(212, 175, 55, 0.15)",
          border: "1px solid rgba(212, 175, 55, 0.5)",
          color: "#d4af37",
          backdropFilter: "blur(10px)",
          boxShadow: "0 0 15px rgba(212,175,55,0.2)",
        }}
        title={muted ? "Unmute music" : "Mute music"}
      >
        {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
      </motion.button>
    </>
  );
}

// ── Start Screen ──────────────────────────────────────────────────────────────
function StartScreen({ onStart }: { onStart: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="flex flex-col items-center justify-center min-h-screen px-4 text-center relative z-10"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="text-5xl mb-6"
      >
        \u26a1
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="mb-4 max-w-lg w-full"
      >
        <img
          src="/assets/generated/hp-quiz-hero.dim_800x300.png"
          alt="The Wizarding Quiz"
          className="w-full rounded-xl"
          style={{ filter: "drop-shadow(0 0 30px rgba(212,175,55,0.4))" }}
        />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="golden-title font-cinzel text-5xl md:text-7xl font-black tracking-widest mb-2 uppercase"
      >
        The Wizarding Quiz
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.8 }}
        className="font-cinzel text-lg md:text-xl tracking-wider mb-2"
        style={{ color: "rgba(248,245,230,0.7)" }}
      >
        \u2726 Test Your Knowledge of the Magical World \u2726
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="font-fell italic text-base mb-10"
        style={{ color: "rgba(212,175,55,0.6)" }}
      >
        20 Questions \u2022 Multiple Choice \u2022 Hogwarts Awaits
      </motion.p>

      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1.0, duration: 0.8 }}
        className="w-80 h-px mb-10"
        style={{
          background:
            "linear-gradient(90deg, transparent, #d4af37, transparent)",
        }}
      />

      <motion.button
        data-ocid="start.primary_button"
        onClick={onStart}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(212,175,55,0.6)" }}
        whileTap={{ scale: 0.97 }}
        className="font-cinzel text-xl font-bold px-12 py-4 rounded tracking-widest uppercase"
        style={{
          background:
            "linear-gradient(135deg, #b8860b, #d4af37, #ffd700, #d4af37, #b8860b)",
          backgroundSize: "200% auto",
          color: "#0a0820",
          border: "none",
          cursor: "pointer",
          boxShadow:
            "0 0 20px rgba(212,175,55,0.4), 0 4px 20px rgba(0,0,0,0.5)",
        }}
      >
        \u2726 Begin Quiz \u2726
      </motion.button>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        className="mt-12 flex gap-4 text-2xl"
        style={{ color: "rgba(212,175,55,0.4)" }}
      >
        <span>🏰</span>
        <span>🦉</span>
        <span>⚗️</span>
        <span>🌙</span>
        <span>📜</span>
      </motion.div>
    </motion.div>
  );
}

// ── Quiz Screen ───────────────────────────────────────────────────────────────
type AnswerState = { selected: number | null; revealed: boolean };

const OPTION_LABELS = ["A", "B", "C", "D"] as const;
const OPTION_OCIDS = [
  "quiz.item.1",
  "quiz.item.2",
  "quiz.item.3",
  "quiz.item.4",
] as const;

function QuizScreen({ onComplete }: { onComplete: (score: number) => void }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [answerState, setAnswerState] = useState<AnswerState>({
    selected: null,
    revealed: false,
  });

  const question = questions[currentQ];
  const progress = (currentQ / questions.length) * 100;

  const handleAnswer = (idx: number) => {
    if (answerState.revealed) return;
    const correct = idx === question.answer;
    if (correct) setScore((s) => s + 1);
    setAnswerState({ selected: idx, revealed: true });

    setTimeout(() => {
      if (currentQ + 1 >= questions.length) {
        onComplete(score + (correct ? 1 : 0));
      } else {
        setCurrentQ((q) => q + 1);
        setAnswerState({ selected: null, revealed: false });
      }
    }, 1200);
  };

  const getButtonClass = (idx: number): string => {
    if (!answerState.revealed) return "answer-btn";
    if (idx === question.answer) return "answer-btn correct";
    if (idx === answerState.selected) return "answer-btn wrong";
    return "answer-btn";
  };

  return (
    <motion.div
      key={currentQ}
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-center justify-center min-h-screen px-4 py-8 relative z-10"
    >
      <div className="w-full max-w-2xl">
        <div className="flex items-center justify-between mb-4">
          <span
            className="font-cinzel text-sm tracking-widest"
            style={{ color: "rgba(212,175,55,0.7)" }}
          >
            \u2726 QUESTION {currentQ + 1} OF {questions.length}
          </span>
          <span
            className="font-cinzel text-sm tracking-wider"
            style={{ color: "rgba(212,175,55,0.7)" }}
          >
            Score: {score}
          </span>
        </div>

        <div
          className="w-full h-2 rounded-full mb-8"
          style={{
            background: "rgba(212,175,55,0.15)",
            border: "1px solid rgba(212,175,55,0.2)",
          }}
        >
          <div
            className="progress-bar h-full rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="magic-card relative rounded-xl p-8 mb-6">
          <div
            className="absolute top-3 left-3 text-sm"
            style={{ color: "rgba(212,175,55,0.3)" }}
          >
            \u2726
          </div>
          <div
            className="absolute top-3 right-3 text-sm"
            style={{ color: "rgba(212,175,55,0.3)" }}
          >
            \u2726
          </div>
          <div
            className="absolute bottom-3 left-3 text-sm"
            style={{ color: "rgba(212,175,55,0.3)" }}
          >
            \u2726
          </div>
          <div
            className="absolute bottom-3 right-3 text-sm"
            style={{ color: "rgba(212,175,55,0.3)" }}
          >
            \u2726
          </div>
          <h2
            className="font-cinzel text-xl md:text-2xl font-semibold text-center leading-relaxed"
            style={{ color: "#f8f5e6" }}
          >
            {question.q}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {question.options.map((option, idx) => (
            <motion.button
              key={option}
              data-ocid={OPTION_OCIDS[idx]}
              onClick={() => handleAnswer(idx)}
              disabled={answerState.revealed}
              className={`${getButtonClass(idx)} font-cinzel text-sm md:text-base font-medium px-6 py-4 rounded-lg text-left relative overflow-hidden`}
              style={{
                background: "rgba(10, 8, 40, 0.8)",
                border: "1px solid rgba(212, 175, 55, 0.3)",
                color: "#f8f5e6",
                cursor: answerState.revealed ? "default" : "pointer",
              }}
              whileHover={!answerState.revealed ? { scale: 1.02 } : {}}
              whileTap={!answerState.revealed ? { scale: 0.98 } : {}}
            >
              <span
                className="inline-block w-7 h-7 rounded-full text-center leading-7 text-xs mr-3 font-bold"
                style={{
                  background: "rgba(212,175,55,0.2)",
                  border: "1px solid rgba(212,175,55,0.4)",
                  color: "#d4af37",
                  minWidth: "1.75rem",
                }}
              >
                {OPTION_LABELS[idx]}
              </span>
              {option}
              {answerState.revealed && idx === question.answer && (
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-green-400 text-lg">
                  \u2713
                </span>
              )}
              {answerState.revealed &&
                idx === answerState.selected &&
                idx !== question.answer && (
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-red-400 text-lg">
                    \u2717
                  </span>
                )}
            </motion.button>
          ))}
        </div>

        {answerState.revealed && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mt-4 font-fell italic text-sm"
            style={{
              color:
                answerState.selected === question.answer
                  ? "#4ade80"
                  : "#f87171",
            }}
          >
            {answerState.selected === question.answer
              ? "\u2728 Brilliant! That is correct!"
              : `The correct answer was: ${question.options[question.answer]}`}
          </motion.p>
        )}
      </div>
    </motion.div>
  );
}

// ── Results Screen ─────────────────────────────────────────────────────────────
function ResultsScreen({
  score,
  onRestart,
}: { score: number; onRestart: () => void }) {
  const result = getResult(score);
  const percentage = Math.round((score / questions.length) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="flex flex-col items-center justify-center min-h-screen px-4 text-center relative z-10"
    >
      <div className="w-full max-w-xl">
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="text-7xl mb-4"
        >
          {result.emoji}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="font-cinzel text-3xl md:text-4xl font-black mb-2 tracking-widest golden-title uppercase"
        >
          Quiz Complete!
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="magic-card relative rounded-xl p-8 my-8"
        >
          <div
            className="w-28 h-28 rounded-full flex flex-col items-center justify-center mx-auto mb-6"
            style={{
              background: `conic-gradient(${result.color} ${percentage * 3.6}deg, rgba(212,175,55,0.15) 0deg)`,
              boxShadow: `0 0 30px ${result.color}40`,
            }}
          >
            <div
              className="w-24 h-24 rounded-full flex flex-col items-center justify-center"
              style={{ background: "#0a0820" }}
            >
              <span
                className="font-cinzel text-3xl font-black"
                style={{ color: result.color }}
              >
                {score}
              </span>
              <span
                className="font-fell text-xs"
                style={{ color: "rgba(248,245,230,0.5)" }}
              >
                / 20
              </span>
            </div>
          </div>

          <p
            className="font-fell italic text-base mb-4"
            style={{ color: "rgba(248,245,230,0.7)" }}
          >
            You answered {score} out of {questions.length} questions correctly
          </p>

          <div
            className="w-full h-px my-4"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(212,175,55,0.4), transparent)",
            }}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
          >
            <p
              className="font-cinzel text-sm tracking-widest mb-2"
              style={{ color: "rgba(212,175,55,0.6)" }}
            >
              THE SORTING HAT DECLARES YOU:
            </p>
            <h2
              className="font-cinzel text-4xl md:text-5xl font-black tracking-wider mb-4 uppercase"
              style={{
                color: result.color,
                textShadow: `0 0 20px ${result.color}80, 0 0 40px ${result.color}40`,
              }}
            >
              {result.house}
            </h2>
            <p
              className="font-fell italic text-lg leading-relaxed"
              style={{ color: "#f8f5e6" }}
            >
              "{result.message}"
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0 }}
          className="flex justify-center gap-2 mb-8"
        >
          {STAR_INDICES.map((i) => (
            <Star
              key={i}
              size={20}
              fill={i < Math.round(score / 4) ? result.color : "transparent"}
              stroke={result.color}
              style={{ opacity: 0.8 }}
            />
          ))}
        </motion.div>

        <motion.button
          data-ocid="results.primary_button"
          onClick={onRestart}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          whileHover={{
            scale: 1.05,
            boxShadow: "0 0 40px rgba(212,175,55,0.6)",
          }}
          whileTap={{ scale: 0.97 }}
          className="font-cinzel text-lg font-bold px-10 py-4 rounded tracking-widest uppercase"
          style={{
            background:
              "linear-gradient(135deg, #b8860b, #d4af37, #ffd700, #d4af37, #b8860b)",
            backgroundSize: "200% auto",
            color: "#0a0820",
            border: "none",
            cursor: "pointer",
            boxShadow:
              "0 0 20px rgba(212,175,55,0.4), 0 4px 20px rgba(0,0,0,0.5)",
          }}
        >
          \u2726 Try Again \u2726
        </motion.button>
      </div>
    </motion.div>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────
type AppState = "start" | "quiz" | "results";

export default function App() {
  const [appState, setAppState] = useState<AppState>("start");
  const [finalScore, setFinalScore] = useState(0);

  const handleStart = () => setAppState("quiz");
  const handleComplete = (score: number) => {
    setFinalScore(score);
    setAppState("results");
  };
  const handleRestart = () => {
    setFinalScore(0);
    setAppState("start");
  };

  return (
    <div
      className="relative min-h-screen"
      style={{
        background:
          "radial-gradient(ellipse at top, #1a0a3e 0%, #0d0a2e 30%, #060412 60%, #030209 100%)",
      }}
    >
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(ellipse at 20% 50%, rgba(75,0,130,0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(0,0,80,0.2) 0%, transparent 50%)",
        }}
      />

      <FloatingStars />
      <AudioPlayer />

      <main>
        <AnimatePresence mode="wait">
          {appState === "start" && (
            <StartScreen key="start" onStart={handleStart} />
          )}
          {appState === "quiz" && (
            <QuizScreen key="quiz" onComplete={handleComplete} />
          )}
          {appState === "results" && (
            <ResultsScreen
              key="results"
              score={finalScore}
              onRestart={handleRestart}
            />
          )}
        </AnimatePresence>
      </main>

      <footer
        className="fixed bottom-0 left-0 right-0 text-center py-2 z-20"
        style={{ background: "rgba(3,2,9,0.8)", backdropFilter: "blur(10px)" }}
      >
        <p
          className="font-cinzel text-xs tracking-widest"
          style={{ color: "rgba(212,175,55,0.4)" }}
        >
          \u00a9 {new Date().getFullYear()} \u00b7 Built with{" "}
          <span style={{ color: "rgba(212,175,55,0.6)" }}>\u2665</span> using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "rgba(212,175,55,0.6)", textDecoration: "none" }}
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
