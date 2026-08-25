/**
 * All data in this prototype is fictional and for demonstration only.
 * Nothing here comes from a real instructor, learner or booking.
 */

export type Transmission = "Manual" | "Automatic";

export type LessonPackage = {
  id: string;
  name: string;
  price: string;
  meta: string;
  note?: string;
  highlight?: boolean;
};

export type Review = {
  id: string;
  author: string;
  rating: number;
  when: string;
  body: string;
};

export type Instructor = {
  id: string;
  name: string;
  initials: string;
  rating: number;
  reviews: number;
  lessons: number;
  price: number;
  transmissions: Transmission[];
  location: string;
  areas: string[];
  vehicle: string;
  years: number;
  quote: string;
  about: string;
  nextAvailable: string;
  availableThisWeek: boolean;
  badges: string[];
  packages: LessonPackage[];
  slots: { day: string; times: string[] }[];
  reviewList: Review[];
};

export const INSTRUCTORS: Instructor[] = [
  {
    id: "alex-morgan",
    name: "Alex Morgan",
    initials: "AM",
    rating: 4.9,
    reviews: 68,
    lessons: 247,
    price: 35,
    transmissions: ["Manual", "Automatic"],
    location: "Manchester",
    areas: ["Chorlton", "Didsbury", "Withington", "Fallowfield"],
    vehicle: "Volkswagen Polo (2022) · Dual controls",
    years: 8,
    quote: "Patient, friendly and great at building confidence.",
    about:
      "I've been teaching in South Manchester for eight years and I specialise in nervous first-time drivers. Lessons are structured around a clear plan, so you always know what we're working on and what comes next. Pick-up and drop-off anywhere in the areas I cover.",
    nextAvailable: "Tomorrow, 09:00",
    availableThisWeek: true,
    badges: ["Verified instructor", "Usually replies in under an hour"],
    packages: [
      { id: "first", name: "First Lesson", price: "£35", meta: "60 minutes" },
      {
        id: "ten",
        name: "10 Lesson Package",
        price: "£330",
        meta: "10 × 60 minutes",
        note: "Save £20",
        highlight: true,
      },
      {
        id: "intensive",
        name: "Intensive Course",
        price: "From £850",
        meta: "20 hours over 2 weeks",
      },
      {
        id: "test",
        name: "Test Preparation",
        price: "£75",
        meta: "2 hours + mock test",
      },
    ],
    slots: [
      { day: "Tue", times: ["09:00", "11:30", "16:00"] },
      { day: "Wed", times: ["10:00", "14:00"] },
      { day: "Thu", times: ["08:30", "12:00", "17:30"] },
    ],
    reviewList: [
      {
        id: "r1",
        author: "Priya S.",
        rating: 5,
        when: "2 weeks ago",
        body: "I was terrified of roundabouts. Alex broke them down step by step and never made me feel rushed. Passed first time.",
      },
      {
        id: "r2",
        author: "Tom H.",
        rating: 5,
        when: "1 month ago",
        body: "Really clear feedback after every lesson and always on time. The recap notes were genuinely useful.",
      },
      {
        id: "r3",
        author: "Grace W.",
        rating: 4,
        when: "2 months ago",
        body: "Great instructor. Only marking four stars because evening slots were hard to get — worth the wait though.",
      },
    ],
  },
  {
    id: "priya-shah",
    name: "Priya Shah",
    initials: "PS",
    rating: 4.8,
    reviews: 41,
    lessons: 186,
    price: 38,
    transmissions: ["Automatic"],
    location: "Manchester",
    areas: ["Salford", "Eccles", "Worsley"],
    vehicle: "Toyota Yaris Hybrid (2023) · Automatic",
    years: 6,
    quote: "Calm, structured lessons with a clear plan every week.",
    about:
      "Automatic-only instructor covering Salford and the surrounding areas. I work with a lot of learners who are returning to driving after a long break, and with anyone who'd simply rather not think about a clutch.",
    nextAvailable: "Thursday, 13:00",
    availableThisWeek: true,
    badges: ["Verified instructor", "Automatic specialist"],
    packages: [
      { id: "first", name: "First Lesson", price: "£38", meta: "60 minutes" },
      {
        id: "ten",
        name: "10 Lesson Package",
        price: "£360",
        meta: "10 × 60 minutes",
        note: "Save £20",
        highlight: true,
      },
      {
        id: "refresh",
        name: "Refresher Course",
        price: "£140",
        meta: "4 × 60 minutes",
      },
    ],
    slots: [
      { day: "Thu", times: ["13:00", "15:30"] },
      { day: "Fri", times: ["09:30", "11:00", "14:30"] },
    ],
    reviewList: [
      {
        id: "r1",
        author: "Daniel O.",
        rating: 5,
        when: "3 weeks ago",
        body: "Hadn't driven in twelve years. Four refresher lessons and I'm back on the motorway. Brilliant.",
      },
      {
        id: "r2",
        author: "Amy L.",
        rating: 5,
        when: "6 weeks ago",
        body: "Very calm and never once made me feel silly for asking something twice.",
      },
    ],
  },
  {
    id: "daniel-obrien",
    name: "Daniel O'Brien",
    initials: "DO",
    rating: 4.7,
    reviews: 55,
    lessons: 312,
    price: 32,
    transmissions: ["Manual"],
    location: "Stockport",
    areas: ["Stockport", "Cheadle", "Bramhall"],
    vehicle: "Ford Fiesta (2021) · Dual controls",
    years: 12,
    quote: "Twelve years of test routes — I know exactly what examiners look for.",
    about:
      "Manual instructor based in Stockport. Most of my learners come to me for test preparation, and we spend real time on the local test routes rather than driving in circles around a car park.",
    nextAvailable: "Today, 16:00",
    availableThisWeek: true,
    badges: ["Verified instructor", "Test-route specialist"],
    packages: [
      { id: "first", name: "First Lesson", price: "£32", meta: "60 minutes" },
      {
        id: "ten",
        name: "10 Lesson Package",
        price: "£300",
        meta: "10 × 60 minutes",
        note: "Save £20",
        highlight: true,
      },
      {
        id: "test",
        name: "Test Preparation",
        price: "£70",
        meta: "2 hours + mock test",
      },
    ],
    slots: [
      { day: "Today", times: ["16:00"] },
      { day: "Wed", times: ["07:30", "10:00"] },
      { day: "Sat", times: ["09:00", "11:30"] },
    ],
    reviewList: [
      {
        id: "r1",
        author: "Ryan K.",
        rating: 5,
        when: "1 week ago",
        body: "Did two mock tests with Dan before the real thing. Felt like I'd already done it. Passed with three minors.",
      },
      {
        id: "r2",
        author: "Sophie M.",
        rating: 4,
        when: "5 weeks ago",
        body: "Straight-talking and very experienced. Would recommend for test prep especially.",
      },
    ],
  },
  {
    id: "grace-whitfield",
    name: "Grace Whitfield",
    initials: "GW",
    rating: 5.0,
    reviews: 23,
    lessons: 94,
    price: 42,
    transmissions: ["Manual", "Automatic"],
    location: "Leeds",
    areas: ["Headingley", "Horsforth", "Chapel Allerton"],
    vehicle: "MINI Cooper (2023) · Dual controls",
    years: 4,
    quote: "Intensive courses that get you test-ready in two weeks.",
    about:
      "I run intensive and semi-intensive courses in North Leeds for people who need a licence quickly — new jobs, university, moving house. Every course starts with an assessment drive so we build the right plan.",
    nextAvailable: "Monday, 08:00",
    availableThisWeek: false,
    badges: ["Verified instructor", "Intensive courses"],
    packages: [
      { id: "first", name: "First Lesson", price: "£42", meta: "60 minutes" },
      {
        id: "intensive",
        name: "Intensive Course",
        price: "From £980",
        meta: "24 hours over 2 weeks",
        highlight: true,
      },
      {
        id: "ten",
        name: "10 Lesson Package",
        price: "£400",
        meta: "10 × 60 minutes",
        note: "Save £20",
      },
    ],
    slots: [
      { day: "Mon", times: ["08:00", "10:30", "13:00"] },
      { day: "Tue", times: ["08:00", "10:30"] },
    ],
    reviewList: [
      {
        id: "r1",
        author: "Nadia B.",
        rating: 5,
        when: "3 weeks ago",
        body: "Two-week intensive and I passed on the Friday. Intense but incredibly well organised.",
      },
    ],
  },
  {
    id: "marcus-bell",
    name: "Marcus Bell",
    initials: "MB",
    rating: 4.6,
    reviews: 37,
    lessons: 158,
    price: 30,
    transmissions: ["Manual"],
    location: "Sheffield",
    areas: ["Hillsborough", "Crookes", "Walkley"],
    vehicle: "Vauxhall Corsa (2020) · Dual controls",
    years: 5,
    quote: "Flexible evening and weekend lessons around shift work.",
    about:
      "I teach around unsociable hours because that's when a lot of people are actually free. Early mornings, evenings and weekends are all normal lesson times for me.",
    nextAvailable: "Friday, 18:00",
    availableThisWeek: true,
    badges: ["Verified instructor", "Evenings & weekends"],
    packages: [
      { id: "first", name: "First Lesson", price: "£30", meta: "60 minutes" },
      {
        id: "ten",
        name: "10 Lesson Package",
        price: "£280",
        meta: "10 × 60 minutes",
        note: "Save £20",
        highlight: true,
      },
    ],
    slots: [
      { day: "Fri", times: ["18:00", "19:30"] },
      { day: "Sun", times: ["09:00", "10:30", "12:00"] },
    ],
    reviewList: [
      {
        id: "r1",
        author: "Chloe A.",
        rating: 5,
        when: "2 weeks ago",
        body: "Works around my shifts at the hospital, which no one else could do. Really patient too.",
      },
    ],
  },
  {
    id: "hannah-reid",
    name: "Hannah Reid",
    initials: "HR",
    rating: 4.9,
    reviews: 52,
    lessons: 221,
    price: 36,
    transmissions: ["Automatic"],
    location: "Liverpool",
    areas: ["Allerton", "Aigburth", "Woolton"],
    vehicle: "Kia Niro EV (2024) · Automatic",
    years: 7,
    quote: "Electric, automatic and very calm — ideal for anxious learners.",
    about:
      "I teach in a fully electric automatic, which a lot of my learners find much less overwhelming to start in. I work with a lot of anxious drivers and we go entirely at your pace.",
    nextAvailable: "Wednesday, 11:00",
    availableThisWeek: true,
    badges: ["Verified instructor", "Electric vehicle"],
    packages: [
      { id: "first", name: "First Lesson", price: "£36", meta: "60 minutes" },
      {
        id: "ten",
        name: "10 Lesson Package",
        price: "£340",
        meta: "10 × 60 minutes",
        note: "Save £20",
        highlight: true,
      },
      {
        id: "test",
        name: "Test Preparation",
        price: "£72",
        meta: "2 hours + mock test",
      },
    ],
    slots: [
      { day: "Wed", times: ["11:00", "13:30"] },
      { day: "Thu", times: ["09:00", "15:00", "16:30"] },
    ],
    reviewList: [
      {
        id: "r1",
        author: "Ellis T.",
        rating: 5,
        when: "4 days ago",
        body: "I'd had a bad experience with a previous instructor. Hannah completely rebuilt my confidence.",
      },
    ],
  },
];

export type LessonStatus =
  | "confirmed"
  | "available"
  | "cancelled"
  | "released"
  | "rebooked";

export type Lesson = {
  id: string;
  time: string;
  duration: string;
  learner: string | null;
  initials: string | null;
  type: string;
  status: LessonStatus;
  amount?: string;
};

export const TODAY_LESSONS: Lesson[] = [
  {
    id: "l1",
    time: "09:00",
    duration: "2 hours",
    learner: "James Whitaker",
    initials: "JW",
    type: "Test preparation",
    status: "confirmed",
    amount: "£70",
  },
  {
    id: "l2",
    time: "11:30",
    duration: "1 hour",
    learner: "Michael Osei",
    initials: "MO",
    type: "Lesson 3 of 10",
    status: "confirmed",
    amount: "£35",
  },
  {
    id: "l3",
    time: "14:00",
    duration: "1 hour",
    learner: null,
    initials: null,
    type: "Open slot",
    status: "available",
  },
  {
    id: "l4",
    time: "16:00",
    duration: "1 hour",
    learner: "Sarah Doyle",
    initials: "SD",
    type: "Lesson 6 of 10",
    status: "confirmed",
    amount: "£35",
  },
  {
    id: "l5",
    time: "17:30",
    duration: "3 hours",
    learner: "Nadia Brookes",
    initials: "NB",
    type: "Intensive block",
    status: "confirmed",
    amount: "£100",
  },
];

export const LEARNER_REQUESTS = [
  {
    id: "req1",
    name: "Ellis Turner",
    initials: "ET",
    detail: "First lesson · Manual · Chorlton",
    when: "Requested 12 minutes ago",
  },
  {
    id: "req2",
    name: "Nadia Brookes",
    initials: "NB",
    detail: "10-lesson package · Automatic · Didsbury",
    when: "Requested 2 hours ago",
  },
];

export const TOWNS = [
  "All areas",
  "Manchester",
  "Stockport",
  "Leeds",
  "Sheffield",
  "Liverpool",
];
