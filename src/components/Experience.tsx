"use client";

import { MotionConfig } from "motion/react";
import { useLanguage } from "@/lib/language";
import ChapterNavigation from "./ChapterNavigation";
import Contradiction from "./Contradiction";
import CustomCursor from "./CustomCursor";
import EyesSection from "./EyesSection";
import FinalSection from "./FinalSection";
import Footer from "./Footer";
import Hero from "./Hero";
import Introduction from "./Introduction";
import Letter from "./Letter";
import MindCards from "./MindCards";
import PageMarker from "./PageMarker";
import QuestionSection from "./QuestionSection";
import RussianBook from "./RussianBook";
import Snow from "./Snow";
import TopBar from "./TopBar";

function Divider() {
  return (
    <div aria-hidden="true" className="mx-auto w-full max-w-6xl px-6">
      <div className="hairline w-full opacity-60" />
    </div>
  );
}

export default function Experience() {
  const { t } = useLanguage();

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#chapter-1"
        className="type-label sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[110] focus:bg-shadow focus:px-4 focus:py-3 focus:text-paper"
      >
        {t.ui.skipToContent}
      </a>

      <Snow />
      <CustomCursor />
      <TopBar />
      <ChapterNavigation />
      <PageMarker />

      {/* one film grain over the whole book */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[3] overflow-hidden"
      >
        <div className="grain opacity-25" />
      </div>

      <main id="content" className="relative z-10">
        <section id="chapter-1" data-chapter aria-label={t.nav[0].title}>
          <Hero />
          <Introduction />
        </section>

        <Divider />

        <section
          id="chapter-2"
          data-chapter
          className="scroll-mt-20"
          aria-label={t.nav[1].title}
        >
          <EyesSection />
        </section>

        <Divider />

        <section
          id="chapter-3"
          data-chapter
          className="scroll-mt-20"
          aria-label={t.nav[2].title}
        >
          <MindCards />
        </section>

        <Divider />

        <section
          id="chapter-4"
          data-chapter
          className="scroll-mt-20"
          aria-label={t.nav[3].title}
        >
          <RussianBook />
        </section>

        <Divider />

        <section
          id="chapter-5"
          data-chapter
          className="scroll-mt-20"
          aria-label={t.nav[4].title}
        >
          <Contradiction />
        </section>

        <Divider />

        <section
          id="chapter-6"
          data-chapter
          className="scroll-mt-20"
          aria-label={t.nav[5].title}
        >
          <Letter />
        </section>

        <section
          id="chapter-7"
          data-chapter
          className="scroll-mt-0"
          aria-label={t.nav[6].title}
        >
          <QuestionSection />
        </section>

        <section
          id="chapter-8"
          data-chapter
          className="scroll-mt-0"
          aria-label={t.nav[7].title}
        >
          <FinalSection />
        </section>
      </main>

      <Footer />
    </MotionConfig>
  );
}
