"use client";

import { motion } from "framer-motion";

import { revealOnScroll } from "@/shared/lib/motion";

import { DiscoverProjectsButton } from "./ui/DiscoverProjectsButton";
import { DownloadCvCard } from "./ui/DownloadCvCard";
import { ExperienceCard } from "./ui/ExperienceCard";
import { FeaturedWorkCard } from "./ui/FeaturedWorkCard";
import { GithubActivityCard } from "./ui/GithubActivityCard";
import { LanguagesCard } from "./ui/LanguagesCard";
import { LocationCard } from "./ui/LocationCard";
import { SocialTiles } from "./ui/SocialTiles";
import { TechStackCard } from "./ui/TechStackCard";

export const Bento = () => (
  <section id="about" className="scroll-mt-8 py-6">
    <div className="grid gap-4 md:grid-cols-3">
      <motion.div {...revealOnScroll(0)} className="flex min-w-0 flex-col gap-4">
        <LocationCard className="h-[300px]" />
        <SocialTiles />
      </motion.div>

      <motion.div {...revealOnScroll(0.08)} className="flex min-w-0 flex-col gap-4">
        <FeaturedWorkCard />
        <DownloadCvCard />
        <DiscoverProjectsButton />
      </motion.div>

      <motion.div {...revealOnScroll(0.16)} className="flex min-w-0 flex-col gap-4">
        <LanguagesCard />
        <ExperienceCard />
      </motion.div>
    </div>

    <div className="mt-4 grid gap-4 md:grid-cols-2">
      <motion.div {...revealOnScroll(0)} className="min-w-0">
        <GithubActivityCard className="h-full min-h-[240px]" />
      </motion.div>
      <motion.div {...revealOnScroll(0.08)} className="min-w-0">
        <TechStackCard className="h-full min-h-[240px]" />
      </motion.div>
    </div>
  </section>
);
