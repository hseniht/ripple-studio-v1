export type ClassLevel = "Beginner" | "Intermediate" | "Advanced";

export type StudioClass = {
  id: number;
  name: string;
  duration: number;
  description: string;
  category: string;
  level: ClassLevel;
  art: string;
};

export type PricingPlan = {
  id: number;
  name: string;
  description: string;
  price: string;
  period: string;
  classCount: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

export type ScheduleEntry = {
  id: number;
  day: string;
  time: string;
  className: string;
  teacher: string;
  level: ClassLevel;
  color: string;
};

export const classes: StudioClass[] = [
  {
    id: 1,
    name: "Slow Flow",
    duration: 60,
    description: "A gentle, grounding flow to reconnect breath and movement.",
    category: "Yoga",
    level: "Beginner",
    art: "class-art-slow",
  },
  {
    id: 2,
    name: "Mat Pilates",
    duration: 50,
    description: "Build deep, steady strength with thoughtful, low-impact movement.",
    category: "Pilates",
    level: "Intermediate",
    art: "class-art-pilates",
  },
  {
    id: 3,
    name: "Hatha Yoga",
    duration: 60,
    description: "Find balance and space through classic postures and mindful breath.",
    category: "Yoga",
    level: "Beginner",
    art: "class-art-hatha",
  },
  {
    id: 4,
    name: "Rise & Flow",
    duration: 45,
    description: "A bright, energizing practice to meet the morning with intention.",
    category: "Yoga",
    level: "Intermediate",
    art: "class-art-rise",
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    id: 1,
    name: "A first ripple",
    description: "Your first little taste of the studio.",
    price: "29",
    period: " / 3 classes",
    classCount: "A 14-day welcome pass",
    features: ["Try any class on the schedule", "A little time to find your flow", "No experience needed"],
    cta: "Start with three",
  },
  {
    id: 2,
    name: "The steady flow",
    description: "A rhythm you can come back to.",
    price: "89",
    period: " / month",
    classCount: "8 classes each month",
    features: ["Any regular studio class", "One class can roll over", "Bring a friend once a month"],
    cta: "Find your rhythm",
    featured: true,
  },
  {
    id: 3,
    name: "The open current",
    description: "For when you want to move a little more.",
    price: "149",
    period: " / month",
    classCount: "Unlimited monthly classes",
    features: ["Join as many classes as you like", "Priority workshop booking", "Bring a friend once a month"],
    cta: "Go with the flow",
  },
];

export const weeklySchedule: ScheduleEntry[] = [
  { id: 1, day: "Monday", time: "7:30 am", className: "Rise & Flow", teacher: "Maya", level: "Intermediate", color: "sage" },
  { id: 2, day: "Monday", time: "6:00 pm", className: "Mat Pilates", teacher: "Jordan", level: "Intermediate", color: "clay" },
  { id: 3, day: "Tuesday", time: "9:00 am", className: "Slow Flow", teacher: "Maya", level: "Beginner", color: "lavender" },
  { id: 4, day: "Tuesday", time: "5:30 pm", className: "Hatha Yoga", teacher: "Avery", level: "Beginner", color: "sand" },
  { id: 5, day: "Wednesday", time: "7:30 am", className: "Mat Pilates", teacher: "Jordan", level: "Intermediate", color: "clay" },
  { id: 6, day: "Wednesday", time: "6:00 pm", className: "Slow Flow", teacher: "Maya", level: "Beginner", color: "lavender" },
  { id: 7, day: "Thursday", time: "9:00 am", className: "Hatha Yoga", teacher: "Avery", level: "Beginner", color: "sand" },
  { id: 8, day: "Thursday", time: "5:30 pm", className: "Rise & Flow", teacher: "Maya", level: "Intermediate", color: "sage" },
  { id: 9, day: "Friday", time: "8:00 am", className: "Slow Flow", teacher: "Maya", level: "Beginner", color: "lavender" },
  { id: 10, day: "Friday", time: "5:00 pm", className: "Mat Pilates", teacher: "Jordan", level: "Intermediate", color: "clay" },
  { id: 11, day: "Saturday", time: "9:30 am", className: "Hatha Yoga", teacher: "Avery", level: "Beginner", color: "sand" },
  { id: 12, day: "Saturday", time: "11:00 am", className: "Slow Flow", teacher: "Maya", level: "Beginner", color: "lavender" },
  { id: 13, day: "Sunday", time: "10:00 am", className: "Rise & Flow", teacher: "Maya", level: "Intermediate", color: "sage" },
];
