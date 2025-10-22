import { Navigation } from "./components/NavigationSimple";
import { HomeSection } from "./components/HomeSectionSimple";

// Team (your updated version)
import { TeamSection } from "./components/TeamSection";

// What We Do — full (icons + colored borders)
import { WhatWeDoSection } from "./components/WhatWeDoSection";

import { MetricsSection } from "./components/MetricsSection";
import { AccomplishmentsSection } from "./components/AccomplishmentsSectionSimple";
import { ResponsibilitiesSection } from "./components/ResponsibilitiesSection";
import { InitiativesSection } from "./components/InitiativesSection";
// import { Toaster } from "./components/ui/sonner"; // disabled for now

export default function App() {
  return (
    <div
      className="min-h-screen"
      style={{ background: "linear-gradient(180deg, #ffffff 0%, #F5D8B4 100%)" }}
    >
      <Navigation />
      <main className="pt-16">
        <HomeSection />

        {/* Team */}
        <TeamSection />
        {/* Alternatives:
          <TeamSectionSimple />
          <TeamMembers />
        */}

        {/* What We Do */}
        <WhatWeDoSection />

        <MetricsSection />
        <AccomplishmentsSection />
        <ResponsibilitiesSection />
        <InitiativesSection />

        {/* 🧹 Footer removed */}
        {/*
        <footer
          className="py-12 px-8 text-white text-center"
          style={{ background: "linear-gradient(135deg, #5B3A99 0%, #E41E3F 100%)" }}
        >
          <p>© 2025 Team Portal. All rights reserved.</p>
          <p className="mt-2" style={{ color: "rgba(255, 255, 255, 0.8)" }}>
            Built with excellence and dedication
          </p>
        </footer>
        */}
      </main>
      {/* <Toaster position="bottom-right" /> */}
    </div>
  );
}
