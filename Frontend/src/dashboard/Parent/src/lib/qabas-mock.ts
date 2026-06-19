export const children = [
  {
    id: "yassine",
    name: "Yassine",
    age: 7,
    program: "Bareem Qabas",
    progress: 72,
    lastActivity: "Il y a 2h — Sourate Al-Fatiha",
    sessionsActive: 2,
    color: "bg-mint",
    avatar: "Y",
  },
  {
    id: "lina",
    name: "Lina",
    age: 9,
    program: "Rowad Qabas",
    progress: 45,
    lastActivity: "Hier — Lecture de l'alphabet",
    sessionsActive: 3,
    color: "bg-beige",
    avatar: "L",
  },
  {
    id: "adam",
    name: "Adam",
    age: 5,
    program: "Bareem Qabas",
    progress: 88,
    lastActivity: "Aujourd'hui — Quiz interactif",
    sessionsActive: 1,
    color: "bg-coral/20",
    avatar: "A",
  },
];

export const sessions = [
  { id: 1, title: "Révision Sourate Al-Fajr", child: "Yacine", teacher: "Fatima A.", time: "10:00 - 10:45", date: "Aujourd'hui", live: true, color: "primary" },
  { id: 2, title: "Lecture interactive", child: "Lina", teacher: "Khadija B.", time: "14:00 - 14:45", date: "Aujourd'hui", live: false, color: "beige" },
  { id: 3, title: "Sons & Phoniques", child: "Adam", teacher: "Maryam S.", time: "16:30 - 17:00", date: "Demain", live: false, color: "coral" },
  { id: 4, title: "Histoires islamiques", child: "Yacine", teacher: "Fatima A.", time: "10:00 - 10:45", date: "Mer 24 Oct", live: false, color: "mint" },
];

export const notifications = [
  { id: 1, type: "session", title: "Session déplacée", message: "La session de Yassine du jeudi est déplacée à 11h.", time: "Il y a 30min", unread: true },
  { id: 2, type: "message", title: "Nouveau message — Fatima A.", message: "Lina a bien progressé cette semaine !", time: "Il y a 2h", unread: true },
  { id: 3, type: "payment", title: "Paiement validé", message: "Abonnement Standard renouvelé avec succès.", time: "Hier", unread: false },
  { id: 4, type: "news", title: "Nouveau programme disponible", message: "Découvrez « Hufaz Qabas » pour la mémorisation.", time: "Il y a 2 jours", unread: false },
];

export const programs = [
  { id: "bareem", name: "Bareem Qabas", age: "3–6 ans", price: 19, duration: "12 semaines", teacher: "Fatima A.", color: "bg-mint" },
  { id: "rowad", name: "Rowad Qabas", age: "7–10 ans", price: 29, duration: "16 semaines", teacher: "Khadija B.", color: "bg-beige" },
  { id: "hufaz", name: "Hufaz Qabas", age: "10+ ans", price: 40, duration: "24 semaines", teacher: "Maryam S.", color: "bg-coral/20" },
];

export const conversations = [
  { id: 1, teacher: "Fatima A.", program: "Bareem Qabas", lastMessage: "Yassine a très bien participé aujourd'hui !", time: "10:32", unread: 2, online: true },
  { id: 2, teacher: "Khadija B.", program: "Rowad Qabas", lastMessage: "Pouvez-vous confirmer la séance de demain ?", time: "Hier", unread: 0, online: false },
  { id: 3, teacher: "Maryam S.", program: "Bareem Qabas", lastMessage: "Merci pour votre retour 🌸", time: "Lun", unread: 0, online: true },
];

export const messages = [
  { id: 1, from: "teacher", text: "Bonjour Sarah, comment va Yassine cette semaine ?", time: "10:20" },
  { id: 2, from: "me", text: "Très bien merci ! Il aime beaucoup la nouvelle leçon.", time: "10:25" },
  { id: 3, from: "teacher", text: "Parfait 🌿 il a très bien participé aujourd'hui !", time: "10:32" },
];

export const payments = [
  { id: "INV-2025-014", date: "15 Oct 2025", amount: 29, status: "Payé", program: "Rowad Qabas — Lina" },
  { id: "INV-2025-009", date: "15 Sep 2025", amount: 19, status: "Payé", program: "Bareem Qabas — Yassine" },
  { id: "INV-2025-021", date: "15 Nov 2025", amount: 29, status: "À venir", program: "Rowad Qabas — Lina" },
];

export const testimonials = [
  { id: 1, name: "Sarah M.", country: "UK", text: "Mon fils adore ses cours Qabas. Les formateurs sont attentionnés et patients.", rating: 5 },
  { id: 2, name: "Zeinab E.", country: "FR", text: "Une vraie révolution pour l'apprentissage du Coran à la maison. Je recommande !", rating: 5 },
  { id: 3, name: "Yasmina H.", country: "CN", text: "Plateforme claire, ergonomique, et mes enfants apprennent en s'amusant.", rating: 5 },
];
