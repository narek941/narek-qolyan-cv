"use client";

import { MotionConfig } from "framer-motion";

import { PDFExportContent } from "@/features/pdf-export/PDFExportContent";
import { Bento } from "@/widgets/bento";
import { Dock } from "@/widgets/dock";
import { ExperienceSection } from "@/widgets/experience-section";
import { Footer } from "@/widgets/footer";
import { Hero } from "@/widgets/hero";
import { ProjectsShowcase } from "@/widgets/projects-section";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <div aria-hidden className="aurora pointer-events-none absolute inset-x-0 top-0 -z-0 h-[900px] overflow-hidden">
        <div className="aurora-blob aurora-blob--a" />
        <div className="aurora-blob aurora-blob--b" />
        <div className="aurora-blob aurora-blob--c" />
      </div>

      <main className="relative z-10 mx-auto max-w-[1104px] px-6">
        <Hero />
        <Bento />
        <ExperienceSection />
        <ProjectsShowcase />
      </main>

      <Footer />
      <Dock />

      {/* Source for the "Download CV" PDF */}
      <div className="hidden">
        <PDFExportContent />
      </div>
    </MotionConfig>
  );
}
