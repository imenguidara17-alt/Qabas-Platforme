import { Award, BookOpen, HeartHandshake, Medal, Scroll, ShieldCheck, Sparkles, Star, Trophy } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type DashboardNavItem = {
  id: "home" | "learn" | "activities" | "rewards" | "profile";
  label: string;
  icon: LucideIcon;
};

export const dashboardNavItems: DashboardNavItem[] = [
  { id: "home", label: "Home", icon: BookOpen },
  { id: "learn", label: "Learn", icon: Scroll },
  { id: "activities", label: "Activities", icon: HeartHandshake },
  { id: "rewards", label: "Rewards", icon: Trophy },
  { id: "profile", label: "Profile", icon: ShieldCheck },
];

export const quickActions = [
  {
    title: "Lessons",
    subtitle: "Arabic games and stories",
    reward: "+40 XP",
    iconBackground: "flex h-12 w-12 items-center justify-center rounded-2xl bg-[#10878b] text-white shadow-[0_4px_12px_rgba(16,135,139,0.35)]",
    Icon: BookOpen,
  },
  {
    title: "Activities",
    subtitle: "Daily quiz and play",
    reward: "+70 XP",
    iconBackground: "flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f26649] text-white shadow-[0_4px_12px_rgba(242,102,73,0.35)]",
    Icon: Sparkles,
  },
  {
    title: "Rewards",
    subtitle: "Collect badges and stars",
    reward: "+50 XP",
    iconBackground: "flex h-12 w-12 items-center justify-center rounded-2xl bg-[#efc358] text-white shadow-[0_4px_12px_rgba(239,195,88,0.4)]",
    Icon: Star,
  },
];

export const homeHighlights = [
  {
    title: "Friendly stories",
    description: "Follow sweet characters through every lesson.",
  },
  {
    title: "Small wins",
    description: "Earn rewards for every correct answer.",
  },
  {
    title: "Easy progress",
    description: "Track your learning with bright visuals.",
  },
];

export type LearningModule = {
  title: string;
  subtitle: string;
  percent: number;
  completed: number;
  locked: number;
  Icon: LucideIcon;
};

export const learningModules: LearningModule[] = [
  {
    title: "Arabic Learning",
    subtitle: "Letters, words and playful reading.",
    percent: 78,
    completed: 8,
    locked: 2,
    Icon: BookOpen,
  },
  {
    title: "Quran Learning",
    subtitle: "Short verses and beautiful recitation.",
    percent: 54,
    completed: 5,
    locked: 3,
    Icon: Scroll,
  },
  {
    title: "Islamic Values",
    subtitle: "Kindness, gratitude and teamwork.",
    percent: 92,
    completed: 11,
    locked: 0,
    Icon: HeartHandshake,
  },
];

export type ActivityItem = {
  title: string;
  status: string;
  reward: string;
  due: string;
  type: string;
  action: string;
  completed?: boolean;
};

export const activities: ActivityItem[] = [
  {
    title: "Quran quiz",
    status: "Ready to start",
    reward: "+80 XP",
    due: "Today",
    type: "Quiz",
    action: "Start",
    completed: false,
  },
  {
    title: "Story assignment",
    status: "Submit your voice note",
    reward: "+100 XP",
    due: "Tomorrow",
    type: "Assignment",
    action: "Submit",
    completed: false,
  },
  {
    title: "Daily challenge",
    status: "Complete 3 fun tasks",
    reward: "+60 XP",
    due: "Today",
    type: "Challenge",
    action: "Begin",
    completed: true,
  },
];

export type RewardBadge = {
  title: string;
  subtitle: string;
  xp: string;
  earned: boolean;
  Icon: LucideIcon;
};

export const rewardBadges: RewardBadge[] = [
  {
    title: "Star Reader",
    subtitle: "Completed 5 Arabic lessons.",
    xp: "+120 XP",
    earned: true,
    Icon: Star,
  },
  {
    title: "Quran Explorer",
    subtitle: "Learned 3 Quran verses.",
    xp: "+140 XP",
    earned: true,
    Icon: Award,
  },
  {
    title: "Kindness Hero",
    subtitle: "Finished the values module.",
    xp: "+100 XP",
    earned: false,
    Icon: Medal,
  },
];

export type RewardGoal = {
  title: string;
  description: string;
  progress: number;
  detail: string;
};

export const rewards: RewardGoal[] = [
  {
    title: "Golden Quran Explorer",
    description: "Earn 200 XP to unlock the next badge.",
    progress: 64,
    detail: "Only a few lessons left to reach the treasure chest.",
  },
  {
    title: "Moonlight Reader",
    description: "Complete 3 live sessions this week.",
    progress: 55,
    detail: "A shiny award is waiting after your next live class.",
  },
];

export type ProfileStat = {
  label: string;
  value: string;
  Icon: LucideIcon;
};

export const profileStats: ProfileStat[] = [
  { label: "XP earned", value: "820", Icon: Sparkles },
  { label: "Lessons", value: "18", Icon: BookOpen },
  { label: "Badges", value: "7", Icon: Medal },
  { label: "Streak", value: "6 days", Icon: Trophy },
];

export type SessionItem = {
  title: string;
  description: string;
  time: string;
  type: string;
};

export const upcomingSessions: SessionItem[] = [
  {
    title: "Arabic Letters Practice",
    description: "Live lesson with Mr. Sami.",
    time: "Tomorrow 4:00 PM",
    type: "Live",
  },
  {
    title: "Quran Memory Game",
    description: "Family challenge and reward.",
    time: "Friday 3:00 PM",
    type: "Play",
  },
  {
    title: "Values Storytime",
    description: "Kindness and gratitude stories.",
    time: "Saturday 10:00 AM",
    type: "Story",
  },
];
