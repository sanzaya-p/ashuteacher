import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "IGNOU TEE Exam War Room — Last-Night Revision, Past Paper Solver & Guess Questions (MCA, BCA, MBA, BAG, BCOMG)",
  description:
    "Cramming for IGNOU Term-End Examinations (TEE)? Enter any IGNOU course code (MCS-201, BCS-012, MMPC-004, BEVAE-181, BCOC-131, MEG-01), upload past TEE PDFs, or paste YouTube revision videos for instant Voice Blackboard solutions in English, Hindi, Odia & 95 languages. Start free with 30 credits!",
  alternates: {
    canonical: "https://ashuteacher.vercel.app/ignou",
  },
  openGraph: {
    title: "🔥 IGNOU TEE Exam War Room — Solve Past Papers & 1-Night Revision Free",
    description:
      "Type any IGNOU course code or upload your previous-year TEE paper PDF for step-by-step voice-narrated blackboard solutions, formula cheat sheets & mock quizzes. 30 Free Credits!",
    url: "https://ashuteacher.vercel.app/ignou",
  },
};

export default function IgnouLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
