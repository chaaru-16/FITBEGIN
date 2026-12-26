export interface FacilityItem {
  id: string;
  title: string;
  description: string;
  tintColor: string;
  iconName:
    | "person"
    | "nutrition"
    | "instruments"
    | "shower"
    | "locker"
    | "community";
}

export interface ServiceItem {
  id: string;
  title: string;
  image: string;
  bgColor: string;
  archColor: string;
  description: string;
}

export interface TrainerItem {
  id: string;
  name: string;
  role: string;
  image: string;
  specialty: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  avatar: string;
  quote: string;
  rating: number;
  gradientClass: string;
}

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Blog", href: "#blog" },
  { label: "Services", href: "#services" },
  { label: "Trainers", href: "#trainers" },
];

export const FACILITIES: FacilityItem[] = [
  {
    id: "1-1-trainer",
    title: "1 - 1 Trainer",
    description:
      "Personalized training tailored to your goals, with full attention from a certified expert to maximize results.",
    tintColor: "#ece9f6",
    iconName: "person",
  },
  {
    id: "nutrition-plan",
    title: "Nutrition Plan",
    description:
      "Get a diet plan that adapts to your lifestyle, food preferences, medical conditions, and fitness targets.",
    tintColor: "#e3f0e8",
    iconName: "nutrition",
  },
  {
    id: "exclusive-instruments",
    title: "Exclusive Instruments",
    description:
      "Fully equipped with the latest smart technology to deliver precise, high-quality output and results.",
    tintColor: "#fdf4df",
    iconName: "instruments",
  },
  {
    id: "shower-facility",
    title: "Shower Facility",
    description:
      "Clean, private, and fully equipped showers with hot water and premium amenities for your comfort.",
    tintColor: "#e4f2f8",
    iconName: "shower",
  },
  {
    id: "personal-locker",
    title: "Personal Locker",
    description:
      "Keep your belongings safe and accessible with our secure personal lockers featuring smart lock access.",
    tintColor: "#f8e6ea",
    iconName: "locker",
  },
  {
    id: "fitness-community",
    title: "Fitness Community",
    description:
      "A motivating global fitness community with expert trainers, group workouts, and modern facilities.",
    tintColor: "#ebebee",
    iconName: "community",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "fitness-training",
    title: "Fitness Training",
    image: "/images/service-1.jpg",
    bgColor: "#e6f5b0",
    archColor: "#edf8c7",
    description:
      "Structured strength, conditioning, and mobility programs designed to build lasting endurance and power.",
  },
  {
    id: "smart-watch",
    title: "Smart Watch",
    image: "/images/service-2.jpg",
    bgColor: "#cce4f0",
    archColor: "#dceef7",
    description:
      "Real-time heart rate, calorie burn, and recovery tracking synced directly with our studio equipment.",
  },
  {
    id: "group-classes",
    title: "Group Fitness Classes",
    image: "/images/service-3.jpg",
    bgColor: "#e3c8fa",
    archColor: "#eedbfd",
    description:
      "High-energy HIIT, yoga, spin, and core sessions led by motivating instructors for every fitness level.",
  },
  {
    id: "nutrition-guidance",
    title: "Nutrition Guidance",
    image: "/images/service-4.jpg",
    bgColor: "#ffd1d4",
    archColor: "#ffe2e4",
    description:
      "Balanced macronutrient coaching and sustainable eating habits to fuel your workouts and recovery.",
  },
];

export const TRAINERS: TrainerItem[] = [
  {
    id: "trainer-1",
    name: "David Miller",
    role: "Fitness Trainer",
    image: "/images/trainer-1.jpg",
    specialty: "Strength & Conditioning",
  },
  {
    id: "trainer-2",
    name: "Elena Vance",
    role: "Yoga & Pilates Coach",
    image: "/images/trainer-2.jpg",
    specialty: "Mobility & Core Balance",
  },
  {
    id: "trainer-3",
    name: "Marcus Reid",
    role: "Athletic Coach",
    image: "/images/trainer-3.jpg",
    specialty: "HIIT & Functional Power",
  },
  {
    id: "trainer-4",
    name: "Liam Carter",
    role: "Bodybuilding Coach",
    image: "/images/trainer-4.jpg",
    specialty: "Hypertrophy & Nutrition",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "review-1",
    name: "Cody Mendoza",
    role: "Member since 2023",
    avatar: "/images/avatar-1.jpg",
    quote:
      "Joining FITBEGIN completely transformed my daily routine. The trainers keep every session challenging yet approachable, and the equipment is always spotless.",
    rating: 5,
    gradientClass: "from-[#ffd6de] via-[#ffe1e7] to-[#ffedf0]",
  },
  {
    id: "review-2",
    name: "Cecilia Hunt",
    role: "Yoga & HIIT Member",
    avatar: "/images/avatar-2.jpg",
    quote:
      "I love the positive energy in the group classes. Having both nutrition guidance and 24/7 access made it effortless to stay consistent all year long.",
    rating: 5,
    gradientClass: "from-[#ffe4b5] via-[#ffecd0] to-[#fff4e2]",
  },
  {
    id: "review-3",
    name: "Mason Brooks",
    role: "Personal Training Client",
    avatar: "/images/avatar-3.jpg",
    quote:
      "The coaches genuinely care about your progress. In just four months, I hit my strength goals and feel more energized at work and home.",
    rating: 5,
    gradientClass: "from-[#bdf2d5] via-[#d0f7e2] to-[#e4fbf0]",
  },
];

export const BLOG_TOPICS = [
  "Healthy Eating",
  "Well-being",
  "Yoga & Stretch",
  "Strength",
  "Cardio",
  "HIIT",
  "Fitness",
  "Mindfulness",
];
