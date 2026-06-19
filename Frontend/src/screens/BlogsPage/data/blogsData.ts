export type BlogCategory =
  | "Arabic Learning"
  | "Quran & Tajweed"
  | "Parenting Tips"
  | "Activities"
  | "Success Stories";

export interface BlogPost {
  id: number;
  category: BlogCategory;
  title: string;
  excerpt: string;
  image: string;
  author: string;
  authorImage: string;
  authorBio: string;
  date: string;
  readTime: string;
  accentColor: string;
  content: BlogContent[];
}

export type BlogContent =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "list"; items: string[] };

export const blogsData: BlogPost[] = [
  {
    id: 1,
    category: "Arabic Learning",
    title: "5 Fun Ways to Teach Arabic Alphabet to Toddlers",
    excerpt:
      "Discover playful, screen-free techniques backed by early childhood educators to spark a lifelong love of Arabic in children aged 2 to 5.",
    image: "/images/blog-1.png",
    author: "Fatima Al-Rashid",
    authorImage: "/images/fatima-teacher.jpg",
    authorBio: "Early childhood Arabic educator with 12 years of classroom experience across Tunisia and Canada.",
    date: "May 28, 2026",
    readTime: "6 min read",
    accentColor: "#10878B",
    content: [
      {
        type: "paragraph",
        text: "Teaching Arabic to toddlers does not have to be a formal classroom affair. Young children learn through play, movement, and sensory experiences — and the Arabic alphabet is a perfect canvas for all three.",
      },
      {
        type: "heading",
        text: "1. Sing the Alphabet Together",
      },
      {
        type: "paragraph",
        text: "Melody is one of the most powerful memory tools for young children. Simple, repetitive songs that introduce letters one by one help toddlers internalize sounds before they can even read. Many Qabas families report that after just two weeks of daily singing, their children can recognize the first ten letters with ease.",
      },
      {
        type: "heading",
        text: "2. Sand Writing",
      },
      {
        type: "paragraph",
        text: "Fill a shallow tray with fine sand or salt and let your child trace each letter with their finger. The tactile experience creates a strong kinesthetic memory — the shape of the letter is physically felt, not just seen. This works beautifully from age 2.5 onward.",
      },
      {
        type: "quote",
        text: "When my daughter traced ب in the sand for the first time, her face lit up. She said it looked like a boat. Now she calls every باء a little boat.",
        attribution: "Parent from Qabas community",
      },
      {
        type: "heading",
        text: "3. Letter Matching Games",
      },
      {
        type: "paragraph",
        text: "Print large letter cards and scatter them around the room. Call out a letter name and watch your child race to find it. This game builds recognition speed while keeping energy levels high — perfect for active toddlers who struggle to sit still.",
      },
      {
        type: "heading",
        text: "4. Edible Letter Art",
      },
      {
        type: "paragraph",
        text: "Use crackers, fruit slices, or soft dough to shape letters. Children are remarkably motivated when food is involved. Forming the letter ع with banana slices and then eating it creates a joyful, multi-sensory memory.",
      },
      {
        type: "heading",
        text: "5. Storytime with Letter Heroes",
      },
      {
        type: "paragraph",
        text: "Give each letter a character and a short story. The letter ش is a sun who sneezes every morning (شمس — sun). The letter ق is a king who lives in a tall castle (قصر — castle). Narrative hooks give abstract symbols meaning, and meaning drives retention.",
      },
      {
        type: "list",
        items: [
          "Keep sessions under 10 minutes for children under 4",
          "Celebrate every small win with genuine praise",
          "Revisit previously learned letters regularly to reinforce memory",
          "Mix methods — variety prevents boredom",
        ],
      },
      {
        type: "paragraph",
        text: "The most important ingredient is consistency. Even five minutes a day, done joyfully, outperforms a 45-minute lesson filled with pressure. Trust the process and let curiosity lead.",
      },
    ],
  },
  {
    id: 2,
    category: "Quran & Tajweed",
    title: "How Tajweed Rules Help Children Love the Quran",
    excerpt:
      "When children learn the melody of proper recitation early, the Quran becomes a source of joy rather than a chore.",
    image: "/images/blog-2.png",
    author: "Youssef Benali",
    authorImage: "/images/ahmed-teacher.jpg",
    authorBio: "Certified Tajweed instructor and Quran teacher with ijazah, teaching children online since 2018.",
    date: "May 20, 2026",
    readTime: "5 min read",
    accentColor: "#10878B",
    content: [
      {
        type: "paragraph",
        text: "There is a common misconception that Tajweed is something children learn after they have already memorized the Quran. In reality, introducing the melody and rhythm of correct recitation from the very first lesson is one of the most effective ways to build a lasting, loving relationship with the Quran.",
      },
      {
        type: "heading",
        text: "Why Start Early?",
      },
      {
        type: "paragraph",
        text: "Children's ears and vocal cords are far more adaptable than adults'. A child who hears and produces correct Arabic sounds before the age of seven develops phonemic awareness that adults often spend years trying to acquire. Early Tajweed is not about rules — it is about the ear.",
      },
      {
        type: "quote",
        text: "The Quran was revealed with its own melody. Teaching children that melody first means they are always reading the same Quran, not a flattened version of it.",
        attribution: "Sheikh Omar Farouq, Qabas Quran faculty",
      },
      {
        type: "heading",
        text: "Making Rules Feel Like Play",
      },
      {
        type: "paragraph",
        text: "At Qabas, we introduce Tajweed rules through storytelling and visual metaphors. The Noon Sakinah is a sleeping moon that hides or transforms depending on its neighbors. Children remember these stories long before they can articulate the technical rule — and the technical rule clicks into place naturally when they encounter it formally.",
      },
      {
        type: "list",
        items: [
          "Use audio recordings of beautiful reciters as daily background sound",
          "Praise correct pronunciation immediately and specifically",
          "Never correct a child mid-recitation — wait for a natural pause",
          "Let children teach each other — peer instruction reinforces mastery",
        ],
      },
      {
        type: "paragraph",
        text: "The goal is not perfection. The goal is a child who reaches for the Quran voluntarily, who finds comfort in its sound, and who grows into an adult who recites with both accuracy and love.",
      },
    ],
  },
  {
    id: 3,
    category: "Parenting Tips",
    title: "Balancing School and Arabic Learning: A Parent's Guide",
    excerpt:
      "Practical, real-world strategies to weave Arabic practice into your child's daily routine without overwhelm.",
    image: "/images/blog-3.png",
    author: "Nour El-Khatib",
    authorImage: "/images/yasmine-teacher.jpg",
    authorBio: "Parent educator and Arabic language advocate based in Montreal, co-founder of the Qabas Parent Community.",
    date: "May 14, 2026",
    readTime: "7 min read",
    accentColor: "#f26649",
    content: [
      {
        type: "paragraph",
        text: "Between school homework, extracurricular activities, and family life, Arabic practice can easily slip to the bottom of the priority list. But sustaining it does not require heroic effort — it requires smart integration.",
      },
      {
        type: "heading",
        text: "The 10-Minute Rule",
      },
      {
        type: "paragraph",
        text: "Research in habit formation consistently shows that small, daily actions outperform long, infrequent ones. Ten minutes of focused Arabic — right after school snack, before dinner, or at bedtime — builds a reliable habit without triggering resistance.",
      },
      {
        type: "heading",
        text: "Stack It onto an Existing Habit",
      },
      {
        type: "paragraph",
        text: "Habit stacking means attaching a new behavior to something your child already does automatically. Drive to school? Play an Arabic song. Breakfast time? Point to objects and name them in Arabic. Bath time? Practice the alphabet on the foggy mirror. These micro-moments accumulate into real progress.",
      },
      {
        type: "quote",
        text: "We stopped having battles the day we stopped calling it 'Arabic class' and started calling it our special morning game.",
        attribution: "Qabas parent, Toronto",
      },
      {
        type: "heading",
        text: "Involve the Whole Family",
      },
      {
        type: "paragraph",
        text: "When siblings and parents participate — even imperfectly — Arabic becomes a family project rather than a child's burden. A weekly family Arabic game night, even for 20 minutes, creates shared memory and motivation that no structured curriculum can replicate.",
      },
      {
        type: "list",
        items: [
          "Choose one consistent time slot and protect it",
          "Let your child choose between two Arabic activities — autonomy boosts engagement",
          "Track progress visually with a sticker chart or progress map",
          "Celebrate milestones: 10 letters, first word, first sentence",
          "Talk to the Qabas teacher if motivation drops — early intervention works",
        ],
      },
    ],
  },
  {
    id: 4,
    category: "Activities",
    title: "Creative Arabic Crafts for Young Learners",
    excerpt:
      "From letter stamps to storytelling puppets — hands-on projects that make Arabic letters unforgettable.",
    image: "/images/blog-4.png",
    author: "Leila Mansouri",
    authorImage: "/images/lina-teacher.jpg",
    authorBio: "Art educator and Arabic teacher who integrates creative arts into language learning for children aged 4–10.",
    date: "May 10, 2026",
    readTime: "4 min read",
    accentColor: "#4BBD97",
    content: [
      {
        type: "paragraph",
        text: "Children who make something with their hands remember it. When a child cuts out the letter ح and glues it onto a paper donkey (حمار), the word and the letter become inseparable in their memory. Here are five craft projects you can do at home with simple supplies.",
      },
      {
        type: "heading",
        text: "1. Arabic Letter Stamps",
      },
      {
        type: "paragraph",
        text: "Cut letter shapes from thick craft foam and glue them onto wooden blocks. Dip in paint and stamp onto paper. Children can build words, make patterns, or simply explore the shapes. This works for ages 3 and up and keeps little hands busy for an hour.",
      },
      {
        type: "heading",
        text: "2. Calligraphy Watercolor Art",
      },
      {
        type: "paragraph",
        text: "Write a word in large, bold letters using white crayon on white paper. Let the child paint over it with watercolors — the letter magically appears. The surprise element makes this activity memorable and doubles as a conversation about the word's meaning.",
      },
      {
        type: "heading",
        text: "3. Letter Puppets",
      },
      {
        type: "paragraph",
        text: "Assign each letter a character and make a simple paper bag puppet. ث is a fox (ثعلب), ج is a camel (جمل). Children then perform mini puppet shows — an activity that combines speaking, creativity, and memory in one irresistible package.",
      },
      {
        type: "list",
        items: [
          "All crafts work best in 20–30 minute sessions",
          "Display finished work prominently — pride is a powerful motivator",
          "Photograph the process, not just the result, for a learning portfolio",
          "Connect each craft to a Qabas lesson to reinforce classroom learning",
        ],
      },
    ],
  },
  {
    id: 5,
    category: "Success Stories",
    title: "From Zero to Fluent: Aisha's Arabic Journey",
    excerpt:
      "How a shy six-year-old in Toronto became a confident Arabic speaker in just 18 months with Qabas.",
    image: "/images/blog-5.png",
    author: "Editorial Team",
    authorImage: "/images/logo_multicolore.svg",
    authorBio: "The Qabas editorial team shares student success stories and parent experiences from our global community.",
    date: "May 5, 2026",
    readTime: "6 min read",
    accentColor: "#EFC358",
    content: [
      {
        type: "paragraph",
        text: "When Aisha's mother enrolled her in Qabas in January 2025, the six-year-old had never heard Arabic spoken in her home. Her grandparents in Algeria spoke it, but the family had lived in Toronto for a decade and English had taken over completely.",
      },
      {
        type: "paragraph",
        text: "\"She was so shy on her first Zoom call,\" recalls her mother, Samia. \"She kept hiding behind her stuffed rabbit and whispering. The teacher, Ms. Fatima, just kept gently including her, never forcing. After three sessions, Aisha was raising her virtual hand.\"",
      },
      {
        type: "heading",
        text: "The Turning Point",
      },
      {
        type: "paragraph",
        text: "Eight months in, the family visited Algeria for Eid. For the first time, Aisha could speak directly to her grandmother — haltingly, with many gaps, but genuinely. \"My mother cried,\" Samia says. \"I cried. Aisha just kept talking. She had no idea why we were emotional.\"",
      },
      {
        type: "quote",
        text: "I want to keep learning Arabic because I want to understand what Teta says when she talks to the birds in the morning.",
        attribution: "Aisha, age 7",
      },
      {
        type: "heading",
        text: "Where She Is Now",
      },
      {
        type: "paragraph",
        text: "Eighteen months after starting, Aisha is in the Rowad Qabas track — designed for 10–12 year olds — because her level has outpaced her age group. She reads short chapter books in Arabic and recently wrote her first letter in Arabic to her grandmother. The letter took her two hours and she refused any help.",
      },
      {
        type: "paragraph",
        text: "Every child's journey looks different. Aisha's story is not a formula — it is a reminder that connection is the most powerful motivator in any language journey.",
      },
    ],
  },
  {
    id: 6,
    category: "Arabic Learning",
    title: "The Science Behind Language Learning in Early Childhood",
    excerpt:
      "Neuroscience confirms what parents have always felt — early exposure to Arabic shapes the brain for life.",
    image: "/images/blog-6.png",
    author: "Dr. Samira Hassan",
    authorImage: "/images/sarra-teacher.jpg",
    authorBio: "Cognitive neuroscientist specializing in bilingual language acquisition. Advisor to the Qabas curriculum team.",
    date: "Apr 28, 2026",
    readTime: "8 min read",
    accentColor: "#10878B",
    content: [
      {
        type: "paragraph",
        text: "The first seven years of a child's life represent what neuroscientists call a critical period for language acquisition. During this window, the brain is physically wiring itself for language at a pace it will never reach again.",
      },
      {
        type: "heading",
        text: "Critical Periods and Phonemic Windows",
      },
      {
        type: "paragraph",
        text: "Arabic has phonemes — distinctive sounds — that do not exist in English, French, or most European languages. The emphatic consonants (ص، ض، ط، ظ) and the pharyngeal consonants (ع، ح) require muscle memory in the throat and tongue that adults struggle to acquire. Children exposed before age seven learn these sounds as naturally as their native language.",
      },
      {
        type: "quote",
        text: "The question is not whether children can learn Arabic. The question is whether we give them the window before the window closes.",
        attribution: "Dr. Samira Hassan",
      },
      {
        type: "heading",
        text: "Bilingualism Is a Gift, Not a Burden",
      },
      {
        type: "paragraph",
        text: "Research consistently shows that bilingual children develop stronger executive function, better attention control, and greater cognitive flexibility compared to monolingual peers. Learning Arabic alongside English or French does not slow general development — it accelerates it.",
      },
      {
        type: "list",
        items: [
          "Exposure before age 7 produces near-native phonemic accuracy",
          "Bilingual children show stronger working memory across all subjects",
          "Heritage language learning reinforces cultural identity and mental health",
          "Code-switching between languages is a sign of mastery, not confusion",
        ],
      },
    ],
  },
  {
    id: 7,
    category: "Quran & Tajweed",
    title: "Building a Quran Memorization Routine That Works",
    excerpt:
      "Small, consistent sessions beat marathon cramming every time. Here is how to make Hifz stick.",
    image: "/images/jouyful.png",
    author: "Sheikh Omar Farouq",
    authorImage: "/images/omar-teacher.jpg",
    authorBio: "Hafiz of the Quran with ijazah in the Hafs narration. Teaches Hifz to children and adults at Qabas.",
    date: "Apr 22, 2026",
    readTime: "5 min read",
    accentColor: "#10878B",
    content: [
      {
        type: "paragraph",
        text: "Many parents come to me frustrated. Their child memorized a Surah in class but forgot it completely two weeks later. This is not a memory problem — it is a review problem. Memorization without a structured revision system is like filling a bucket with a hole in it.",
      },
      {
        type: "heading",
        text: "The New–Recent–Old System",
      },
      {
        type: "paragraph",
        text: "Every daily session should have three parts: new material (one to three ayahs), recent material (memorized in the past two weeks), and old material (anything before that). The ratio should be roughly 20% new, 40% recent, 40% old. This feels counterintuitive to parents who want to push forward quickly, but it is the only way to build a permanent, accessible memory.",
      },
      {
        type: "heading",
        text: "Consistency Over Intensity",
      },
      {
        type: "paragraph",
        text: "Twenty minutes every day without exception builds stronger Hifz than two-hour weekend sessions. The brain consolidates memories during sleep — daily sessions give it daily material to consolidate. Weekend sessions give it a flood it cannot process efficiently.",
      },
      {
        type: "quote",
        text: "The companions of the Prophet memorized ten ayahs at a time, mastered their meaning, and moved on. Mastery and movement, not speed.",
        attribution: "Sheikh Omar Farouq",
      },
      {
        type: "list",
        items: [
          "Morning sessions (after Fajr) show the highest retention in most studies",
          "Always recite to someone — solo revision has a much higher error rate",
          "Record your child reciting — hearing themselves builds confidence",
          "Never skip the old review, even on tired days — reduce new material instead",
        ],
      },
    ],
  },
  {
    id: 8,
    category: "Activities",
    title: "Weekend Arabic Learning Games for the Whole Family",
    excerpt:
      "Turn Saturday morning into a joyful Arabic adventure with these screen-free family games.",
    image: "/images/motherkid.png",
    author: "Fatima Al-Rashid",
    authorImage: "/images/fatima-teacher.jpg",
    authorBio: "Early childhood Arabic educator with 12 years of classroom experience across Tunisia and Canada.",
    date: "Apr 16, 2026",
    readTime: "4 min read",
    accentColor: "#4BBD97",
    content: [
      {
        type: "paragraph",
        text: "Saturday morning. No school, no schedule pressure. This is the perfect time to transform the kitchen table into an Arabic language playground. These games work for mixed ages — parents and grandparents included.",
      },
      {
        type: "heading",
        text: "Arabic Word Association",
      },
      {
        type: "paragraph",
        text: "One player says an Arabic word. The next player must say a word that starts with the last letter of the previous word. Simple, fast-paced, and surprisingly competitive. Younger children can use a visual dictionary for support.",
      },
      {
        type: "heading",
        text: "Arabic Pictionary",
      },
      {
        type: "paragraph",
        text: "Draw a word — your family guesses it in Arabic. No English allowed. The artist cannot speak. The result is always laughter, always learning. Use a whiteboard or a large notepad for repeated play.",
      },
      {
        type: "heading",
        text: "Arabic Bingo",
      },
      {
        type: "paragraph",
        text: "Make simple bingo cards with Arabic words your children are currently learning. Call out the translation or a definition — they find the Arabic word. First to five in a row wins. Customize the word bank to match exactly what is being studied in Qabas that week.",
      },
      {
        type: "list",
        items: [
          "Keep games short — 20 minutes maximum for mixed-age groups",
          "Let children make up the rules sometimes — ownership boosts engagement",
          "Small prizes (a sticker, choosing dinner) make it feel special",
          "Document the session with a quick photo for the Qabas parent community",
        ],
      },
      {
        type: "paragraph",
        text: "Language learning happens in relationship. When the whole family plays together, Arabic stops being a school subject and becomes a shared family language — even if only for one hour on Saturday morning.",
      },
    ],
  },
];

export const featuredPost = blogsData[0];
