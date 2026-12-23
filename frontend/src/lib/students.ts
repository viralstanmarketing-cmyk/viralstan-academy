/**
 * Students shown in the "Real Results" flip cards on the home page.
 *
 * EDIT THIS FILE: replace every "TODO" value with the real details.
 * Photos live in /public/assests/students/ (swap the files or change `photo`).
 *
 * - name:    shown on the front of the card (on the photo)
 * - role:    current job / what they do now
 * - course:  program they completed
 * - city:    optional
 * - note:    short line (their words or an outcome) shown on the back
 */
export interface StudentResult {
  id: string;
  photo: string;
  name: string;
  role: string;
  course: string;
  city?: string;
  note: string;
  /** CSS object-position so the face stays centred in the card */
  focus?: string;
}

export const studentResults: StudentResult[] = [
  {
    id: "s-1",
    photo: "/assests/students/student-1.jpg",
    name: "Simran Kaur",
    role: "Digital Marketing Executive",
    course: "Digital Marketing with AI",
    city: "Mohali",
    note: "Practical projects and mentor feedback helped me land my first role.",
    focus: "50% 30%",
  },
  {
    id: "s-2",
    photo: "/assests/students/student-2.jpg",
    name: "Rohit Sharma",
    role: "Freelance Web Designer",
    course: "Creative & Web",
    city: "Chandigarh",
    note: "Live projects gave me a portfolio that clients actually trust.",
    focus: "50% 25%",
  },
  {
    id: "s-3",
    photo: "/assests/students/student-3.jpg",
    name: "Priya Verma",
    role: "Social Media Manager",
    course: "Digital Marketing with AI",
    city: "Zirakpur",
    note: "The mentors explained everything step by step, even for beginners.",
    focus: "50% 28%",
  },
  {
    id: "s-4",
    photo: "/assests/students/student-4.jpg",
    name: "Anjali Gupta",
    role: "Amazon Seller",
    course: "Amazon Seller Tracks",
    city: "Panchkula",
    note: "I launched my own store with guidance at every stage.",
    focus: "50% 38%",
  },
];
