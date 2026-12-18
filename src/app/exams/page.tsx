import type { Metadata } from "next";
import { GlobalExamRadarClient } from "@/components/GlobalExamRadarClient";

export const metadata: Metadata = {
  title:
    "2027 Global Exam Radar — Live Countdowns, Free Readiness Drills & AI Voice Tutor in 100 Languages | AshuTeacher",
  description:
    "Track upcoming high-stakes exams worldwide (Bangladesh SSC, India JEE & Regional State Boards, Nigeria JAMB UTME, Philippines PRC LET & NLE Nursing, Nepal SEE, Indonesia UTBK-SNBT, Morocco Bac, Gulf Qudurat, East Africa KCSE/ESSLCE & Sri Lanka GCE A/L) with free zero-login readiness drills and AI Voice Blackboard lessons in 100 native languages.",
  alternates: {
    canonical: "https://ashuteacher.vercel.app/exams",
  },
  openGraph: {
    title: "2027 Global Exam Radar — Upcoming Exams in 100 Native Languages",
    description:
      "Free zero-login Exam Readiness Drills, native-language AI Voice Blackboard lessons & printable Master Guess Paper PDFs for upcoming 2027 exams worldwide.",
    url: "https://ashuteacher.vercel.app/exams",
  },
};

export default function GlobalExamRadarPage() {
  return <GlobalExamRadarClient />;
}
