import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, CheckCircle2, Lock, PlayCircle, ArrowRight, ArrowLeft, Star } from "lucide-react";
import { KidProgressBar } from "./components/KidProgressBar";
import { KidModal } from "./components/KidModal";
import { KidToast } from "./components/KidToast";
import { learningModules } from "./data";

interface Props {
  onNavigate?: (page: "home" | "learn" | "activities" | "rewards" | "profile") => void;
}

const moduleLessons: Record<string, { title: string; done: boolean; duration: string; slides: string[] }[]> = {
  "Arabic Learning": [
    { title: "Letters: أ ب ت ث", done: true, duration: "10 min",
      slides: ["Today we learn the first 4 Arabic letters!", "أ (Alef) — like 'a' in apple 🍎", "ب (Ba) — like 'b' in ball ⚽", "ت (Ta) — like 't' in tree 🌳", "ث (Tha) — makes a 'th' sound 💡", "Great job! You know 4 letters now! 🌟"] },
    { title: "Letters: ج ح خ د", done: true, duration: "10 min",
      slides: ["4 more letters today!", "ج (Jeem) — like 'j' in jam 🍓", "ح (Ha) — a soft 'h' from the throat", "خ (Kha) — like 'ch' in Bach 🎵", "د (Dal) — like 'd' in door 🚪", "Well done! 8 letters total! ⭐"] },
    { title: "Letters: ذ ر ز س", done: true, duration: "12 min",
      slides: ["More letters to discover!", "ذ (Thal) — like 'th' in 'the'", "ر (Ra) — like 'r' in run 🏃", "ز (Zay) — like 'z' in zoo 🦁", "س (Seen) — like 's' in sun ☀️", "12 letters learned! You're amazing! 🏆"] },
    { title: "Short vowels (Harakat)", done: true, duration: "15 min",
      slides: ["Harakat are the small marks above/below letters", "Fatha (a) — a short 'a' sound", "Kasra (i) — a short 'i' sound", "Dhamma (u) — a short 'u' sound", "Try reading: بَ بِ بُ", "You can now read with vowels! 🎉"] },
    { title: "Simple words", done: true, duration: "12 min",
      slides: ["Let's read our first Arabic words!", "بَاب means DOOR 🚪", "كِتَاب means BOOK 📚", "قَلَم means PEN ✏️", "مَاء means WATER 💧", "Fantastic! You read 4 words! 🌟"] },
    { title: "Reading short sentences", done: true, duration: "15 min",
      slides: ["Now we read full sentences!", "هَذَا كِتَاب — This is a book", "أَنَا أَحْمَد — I am Ahmad", "الْوَلَدُ كَبِير — The boy is big", "Great reading! Keep it up! ⭐"] },
    { title: "Writing practice", done: true, duration: "20 min",
      slides: ["Time to practice writing!", "Start from right to left ✍️", "Write slowly and carefully", "Practice makes perfect 💪", "You can write Arabic now! 🏆"] },
    { title: "Stories: The lion & the mouse", done: true, duration: "18 min",
      slides: ["🦁 The Lion and the Mouse 🐭", "A big lion was sleeping in the forest...", "A tiny mouse ran over the lion's paw!", "The lion caught the mouse. The mouse said: 'Please let me go!'", "The lion laughed and let the mouse go.", "Later, hunters trapped the lion. The mouse came and chewed the net!", "The lion was free! Small friends can be big helpers! ❤️"] },
    { title: "Connecting letters", done: false, duration: "15 min",
      slides: ["In Arabic, letters connect together!", "بَيْت = ب + يـ + ت = house 🏠", "كَلْب = ك + ل + ب = dog 🐕", "Practice connecting 3 letters", "Now try 4-letter words!", "Excellent! You can connect letters! 🎉"] },
    { title: "Reading fluency", done: false, duration: "20 min",
      slides: ["Let's read faster and smoother!", "Read this sentence out loud", "الْقُرْآنُ نُور — The Quran is light ✨", "اللَّهُ أَكْبَر — God is great", "بِسْمِ اللَّهِ — In the name of God", "You're becoming a fluent reader! 🌟"] },
  ],
  "Quran Learning": [
    { title: "Al-Fatiha — Introduction", done: true, duration: "15 min",
      slides: ["Al-Fatiha is the Opening surah 🕌", "It has 7 beautiful verses", "Muslims recite it in every prayer", "بِسْمِ اللَّهِ الرَّحْمَـٰنِ الرَّحِيمِ", "In the name of Allah, the Most Gracious, the Most Merciful", "Let's memorize it together! 📖"] },
    { title: "Al-Fatiha — Memorization", done: true, duration: "20 min",
      slides: ["Let's memorize Al-Fatiha! 💪", "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", "All praise is for Allah, Lord of all worlds", "الرَّحْمَـٰنِ الرَّحِيمِ — The Most Gracious, Most Merciful", "مَالِكِ يَوْمِ الدِّينِ — Master of the Day of Judgment", "You memorized Al-Fatiha! 🏆✨"] },
    { title: "Al-Ikhlas — Introduction", done: true, duration: "12 min",
      slides: ["Al-Ikhlas is about Allah's oneness ✨", "قُلْ هُوَ اللَّهُ أَحَدٌ — Say: He is Allah, the One", "اللَّهُ الصَّمَدُ — Allah, the Eternal", "لَمْ يَلِدْ وَلَمْ يُولَدْ — He has no children", "This surah equals 1/3 of the Quran! 🌟", "Amazing! You know Al-Ikhlas! 🎉"] },
    { title: "Al-Ikhlas — Memorization", done: true, duration: "18 min",
      slides: ["Practice Al-Ikhlas by heart!", "قُلْ هُوَ اللَّهُ أَحَدٌ", "اللَّهُ الصَّمَدُ", "لَمْ يَلِدْ وَلَمْ يُولَدْ", "وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ", "Perfect! You can recite Al-Ikhlas! 🏆"] },
    { title: "Al-Falaq — Introduction", done: true, duration: "12 min",
      slides: ["Al-Falaq is the surah of daybreak 🌅", "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ", "Say: I seek refuge with the Lord of daybreak", "مِن شَرِّ مَا خَلَقَ — from the evil of what He created", "It protects us from harm 🛡️", "You know Al-Falaq now! ✨"] },
    { title: "An-Nas — Introduction", done: false, duration: "12 min",
      slides: ["An-Nas — Mankind! 👥", "قُلْ أَعُوذُ بِرَبِّ النَّاسِ", "Say: I seek refuge with the Lord of mankind", "مَلِكِ النَّاسِ — King of mankind", "إِلَـٰهِ النَّاسِ — God of mankind", "Well done! Let's keep learning! 🌟"] },
    { title: "Tajweed basics", done: false, duration: "25 min",
      slides: ["Tajweed = reading Quran beautifully 🎵", "Every letter has its own sound", "Makharij = where sound comes from", "Practice Ghunna (nasal sound)", "Practice Madd (lengthening)", "You're learning Tajweed! 🏆"] },
    { title: "Practice recitation", done: false, duration: "20 min",
      slides: ["Time to recite what you know!", "Start with Bismillah 🤲", "Recite Al-Fatiha slowly", "Then recite Al-Ikhlas", "Record yourself and listen back", "Beautiful recitation! Keep it up! 🌟"] },
  ],
  "Islamic Values": [
    { title: "Honesty & Truthfulness", done: true, duration: "15 min",
      slides: ["Sidq = Truthfulness 💛", "The Prophet ﷺ was always honest", "Telling the truth builds trust", "Even when it's hard, be honest!", "Story: The honest merchant 🛒", "Promise to always be honest! 🤝"] },
    { title: "Kindness to others", done: true, duration: "15 min",
      slides: ["Be kind to everyone! 💚", "The Prophet ﷺ was the kindest person", "Smile at others — it's charity! 😊", "Help someone every day", "Be kind to animals too! 🐾", "A kind heart is a beautiful heart! ❤️"] },
    { title: "Respecting parents", done: true, duration: "15 min",
      slides: ["Parents are very special! 👨‍👩‍👧", "Allah says to be good to parents", "Say 'please' and 'thank you'", "Help with small chores", "Make du'a for your parents 🤲", "You're a wonderful child! 🌟"] },
    { title: "Gratitude (Shukr)", done: true, duration: "12 min",
      slides: ["Shukr = Saying thank you! 🙏", "Alhamdulillah = Praise God!", "We say it for everything good", "Water, food, family — all gifts 🎁", "Write 3 things you're grateful for", "Grateful hearts are happy hearts! 😊"] },
    { title: "Patience (Sabr)", done: true, duration: "15 min",
      slides: ["Sabr = Patience 💪", "When something is hard, breathe!", "Allah loves patient people", "Story of Prophet Ayyub ﷺ", "Practice waiting without complaining", "You have great patience! 🏆"] },
    { title: "Sharing & Generosity", done: true, duration: "12 min",
      slides: ["Sharing is caring! 🎁", "Give some of what you have", "Sadaqa = charity is a gift to YOU too", "Share your snack with a friend 🍎", "Help someone in need", "You are so generous! ❤️"] },
    { title: "Prayer & Worship", done: true, duration: "18 min",
      slides: ["Salah = our connection to Allah 🕌", "We pray 5 times a day", "Each prayer takes only a few minutes", "Fajr — dawn prayer 🌅", "Learn the positions of prayer 🤲", "Prayer brings peace to the heart! ✨"] },
    { title: "Teamwork & Community", done: true, duration: "15 min",
      slides: ["Together we are stronger! 🤝", "Muslims are like one body", "Help your classmates", "Be a good team player ⚽", "Community projects = barakah", "You're a great team member! 🌟"] },
    { title: "Caring for nature", done: true, duration: "12 min",
      slides: ["Allah made nature beautiful 🌿", "We are caretakers of the Earth", "Don't litter — pick up trash 🗑️", "Water plants and trees 🌱", "Animals need our care too 🐾", "Be a nature guardian! 🌍"] },
    { title: "The Prophets' stories", done: true, duration: "20 min",
      slides: ["Allah sent many Prophets 🌟", "Prophet Ibrahim ﷺ — Father of nations", "Prophet Musa ﷺ — The one who spoke to Allah", "Prophet Isa ﷺ — Born to Maryam", "Prophet Muhammad ﷺ — The last prophet", "All prophets taught: Love Allah & be good! 💛"] },
    { title: "Review & quiz", done: true, duration: "15 min",
      slides: ["Let's review all our values! 📝", "Honesty · Kindness · Respect", "Gratitude · Patience · Generosity", "Prayer · Teamwork · Nature care", "You've completed the Values module! 🎉", "You are a VALUES CHAMPION! 🏆🌟"] },
  ],
};

const moduleColors = [
  { bg: "from-[#10878b] to-[#065567]", icon: "🔤", badge: "bg-[#E6F4F5] text-[#10878b]", progress: "bg-[#10878b]" },
  { bg: "from-[#efc358] to-[#d4a500]", icon: "📖", badge: "bg-[#FFF9EC] text-[#B8860B]",  progress: "bg-[#efc358]" },
  { bg: "from-[#f26649] to-[#c94422]", icon: "💎", badge: "bg-[#FFF0ED] text-[#C0392B]",  progress: "bg-[#f26649]" },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { type: "spring", stiffness: 80, damping: 18, delay: i * 0.09 },
  }),
};

export const KidLearnPage = ({ onNavigate: _onNavigate }: Props): JSX.Element => {
  const [expanded, setExpanded]   = useState<string | null>(null);
  const [lesson,   setLesson]     = useState<{ module: string; idx: number; title: string; slides: string[] } | null>(null);
  const [slide,    setSlide]      = useState(0);
  const [toast,    setToast]      = useState<{ show: boolean; msg: string; emoji: string }>({ show: false, msg: "", emoji: "" });
  const [doneLessons, setDoneLessons] = useState<Set<string>>(new Set());

  const showToast = (msg: string, emoji: string) => setToast({ show: true, msg, emoji });
  const hideToast = () => setToast((t) => ({ ...t, show: false }));

  const openLesson = (module: string, idx: number) => {
    const lessons = moduleLessons[module];
    if (!lessons?.[idx]) return;
    setLesson({ module, idx, title: lessons[idx].title, slides: lessons[idx].slides });
    setSlide(0);
  };

  const closeLesson = () => setLesson(null);

  const completeLesson = () => {
    if (!lesson) return;
    setDoneLessons((prev) => new Set([...prev, `${lesson.module}-${lesson.idx}`]));
    closeLesson();
    showToast("Lesson completed! +40 XP 🌟", "🎉");
  };

  return (
    <div className="space-y-5">
      <KidToast show={toast.show} message={toast.msg} emoji={toast.emoji} onClose={hideToast} />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 80, damping: 20 }}
        className="rounded-[24px] bg-white p-5 border border-[#E6F4F5] shadow-sm"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9BBEC4]">Learning journey</p>
            <h2 className="mt-1 text-2xl font-black text-[#065567]">Choose your module 📚</h2>
            <p className="mt-1 text-sm font-semibold text-[#4A7D88]">Tap a card to see your lessons</p>
          </div>
          <div className="flex items-center gap-2 rounded-2xl bg-[#EFF9FA] px-4 py-3 self-start">
            <span className="text-xl">✨</span>
            <div>
              <p className="text-xs text-[#4A7D88]">Unlocked</p>
              <p className="font-black text-[#065567]">12 lessons</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Module cards */}
      <div className="space-y-3">
        {learningModules.map((module, i) => {
          const color   = moduleColors[i];
          const lessons = moduleLessons[module.title] ?? [];
          const isOpen  = expanded === module.title;

          return (
            <motion.div key={module.title} custom={i} variants={cardVariants} initial="hidden" animate="visible"
              className="rounded-[22px] bg-white border border-[#E6F4F5] shadow-sm overflow-hidden">
              <button onClick={() => setExpanded(isOpen ? null : module.title)} className="w-full text-left">
                <div className="p-5">
                  <div className="flex items-center gap-4">
                    <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${color.bg} text-2xl shadow-[0_6px_16px_rgba(0,0,0,0.15)]`}>
                      {color.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-black text-[#065567] truncate">{module.title}</h3>
                        <span className={`shrink-0 rounded-xl px-2.5 py-1 text-xs font-bold ${color.badge}`}>{module.percent}%</span>
                      </div>
                      <p className="mt-0.5 text-sm text-[#4A7D88] truncate">{module.subtitle}</p>
                      <div className="mt-2.5">
                        <KidProgressBar value={module.percent} color={color.progress} height="h-2" showLabel={false} />
                      </div>
                    </div>
                    <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 25 }} className="shrink-0 ml-1">
                      <ChevronDown className="h-5 w-5 text-[#9BBEC4]" />
                    </motion.div>
                  </div>
                  <div className="mt-3 flex gap-2 text-xs font-bold">
                    <span className={`rounded-xl px-2.5 py-1 ${color.badge}`}>{module.completed} done</span>
                    {module.locked > 0 && <span className="rounded-xl bg-[#F5F5F5] px-2.5 py-1 text-[#9BBEC4]">{module.locked} locked</span>}
                    <span className="rounded-xl bg-[#F5F5F5] px-2.5 py-1 text-[#9BBEC4]">{lessons.length} total</span>
                  </div>
                </div>
              </button>

              <AnimatePresence>
                {isOpen && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: "easeInOut" }} className="overflow-hidden">
                    <div className="border-t border-[#E6F4F5] px-5 py-3 space-y-1.5">
                      {lessons.map((lsn, li) => {
                        const isDone = lsn.done || doneLessons.has(`${module.title}-${li}`);
                        return (
                          <motion.div key={lsn.title}
                            initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: li * 0.04, type: "spring", stiffness: 200, damping: 25 }}
                            className={`flex items-center gap-3 rounded-xl p-3 ${isDone ? "bg-[#F0FAFA]" : "bg-[#FAFAFA]"}`}
                          >
                            {isDone
                              ? <CheckCircle2 className="h-5 w-5 shrink-0 text-[#10878b]" />
                              : <Lock className="h-5 w-5 shrink-0 text-[#C8D8DB]" />}
                            <span className={`flex-1 text-sm font-semibold ${isDone ? "text-[#065567]" : "text-[#9BBEC4]"}`}>{lsn.title}</span>
                            <span className="text-xs text-[#9BBEC4]">{lsn.duration}</span>
                            {isDone ? (
                              <motion.button
                                whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}
                                onClick={() => openLesson(module.title, li)}
                                className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#E6F4F5] text-[#10878b]"
                              >
                                <PlayCircle className="h-4 w-4" />
                              </motion.button>
                            ) : (
                              <motion.button
                                whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                                onClick={() => openLesson(module.title, li)}
                                className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#10878b] text-white shadow-sm"
                              >
                                <PlayCircle className="h-4 w-4" />
                              </motion.button>
                            )}
                          </motion.div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Extra cards */}
      <div className="grid gap-3 sm:grid-cols-2">
        <motion.div custom={4} variants={cardVariants} initial="hidden" animate="visible"
          className="rounded-[22px] bg-gradient-to-br from-[#065567] to-[#0b3c49] p-5 text-white shadow-sm">
          <div className="text-2xl">🛡️</div>
          <h4 className="mt-2 font-black">Values badge</h4>
          <p className="mt-1 text-sm text-white/70">Complete the Islamic values path to earn a reward.</p>
          <div className="mt-3">
            <KidProgressBar value={92} color="bg-[#efc358]" height="h-2" showLabel={false} />
          </div>
        </motion.div>
        <motion.div custom={5} variants={cardVariants} initial="hidden" animate="visible"
          className="rounded-[22px] bg-gradient-to-br from-[#FFF9EC] to-[#FFF3D0] p-5 border border-[#F2D390] shadow-sm">
          <div className="text-2xl">📖</div>
          <h4 className="mt-2 font-black text-[#065567]">Storytime</h4>
          <p className="mt-1 text-sm text-[#7A6030]">Continue the Quran story from your last chapter.</p>
          <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            onClick={() => openLesson("Arabic Learning", 7)}
            className="mt-3 rounded-xl bg-[#efc358] px-4 py-2 text-sm font-black text-white shadow-[0_4px_12px_rgba(239,195,88,0.35)]">
            Continue →
          </motion.button>
        </motion.div>
      </div>

      {/* ── Lesson Player Modal ── */}
      <KidModal open={!!lesson} onClose={closeLesson} title={`📚 ${lesson?.title ?? ""}`} maxWidth="max-w-md">
        {lesson && (
          <div className="space-y-5">
            {/* Slide progress */}
            <div className="flex items-center gap-1.5">
              {lesson.slides.map((_, si) => (
                <div key={si} className={`h-2 flex-1 rounded-full transition-all ${si <= slide ? "bg-[#10878b]" : "bg-[#E6F4F5]"}`} />
              ))}
            </div>

            {/* Slide content */}
            <AnimatePresence mode="wait">
              <motion.div key={slide}
                initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                transition={{ type: "spring", stiffness: 300, damping: 28 }}
                className="min-h-[140px] rounded-2xl bg-gradient-to-br from-[#EFF9FA] to-[#E6F4F5] p-6 text-center flex flex-col items-center justify-center gap-3"
              >
                {slide === lesson.slides.length - 1 ? (
                  <>
                    <motion.div
                      animate={{ scale: [1, 1.15, 1], rotate: [0, 8, -8, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="text-5xl"
                    >
                      🎉
                    </motion.div>
                    <p className="text-lg font-black text-[#065567]">{lesson.slides[slide]}</p>
                  </>
                ) : (
                  <>
                    <p className="text-xl font-black text-[#065567] leading-relaxed">{lesson.slides[slide]}</p>
                  </>
                )}
                <span className="text-xs font-bold text-[#9BBEC4]">{slide + 1} / {lesson.slides.length}</span>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center gap-3">
              <motion.button whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }}
                onClick={() => setSlide((s) => Math.max(0, s - 1))}
                disabled={slide === 0}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E6F4F5] text-[#4A7D88] disabled:opacity-30"
              >
                <ArrowLeft className="h-5 w-5" />
              </motion.button>

              {slide < lesson.slides.length - 1 ? (
                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  onClick={() => setSlide((s) => s + 1)}
                  className="flex-1 rounded-2xl bg-[#10878b] py-3 font-black text-white shadow-[0_4px_12px_rgba(16,135,139,0.3)]"
                >
                  Next <ArrowRight className="inline h-4 w-4 ml-1" />
                </motion.button>
              ) : (
                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  onClick={completeLesson}
                  className="flex-1 rounded-2xl bg-[#efc358] py-3 font-black text-white shadow-[0_4px_12px_rgba(239,195,88,0.35)]"
                >
                  <Star className="inline h-4 w-4 mr-1" /> Complete lesson!
                </motion.button>
              )}
            </div>
          </div>
        )}
      </KidModal>
    </div>
  );
};
