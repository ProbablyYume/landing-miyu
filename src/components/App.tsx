import { lazy, Suspense, useEffect, useState } from "react";
import { LanguageProvider } from "../i18n/languageContext";
import Hero from "./Hero";
import CurrentChallenge from "./CurrentChallenge";
const CharityStream = lazy(() => import("./CharityStream"));
import About from "./About";
import Shop from "./Shop";
import OtherContentV2 from "./OtherContentV2";
import Footer from "./Footer";
import LanguageSelector from "./LanguageSelector";
import SectionDivider from "./SectionDivider";
import { otherContentData } from "../data/otherContentData";

const CHARITY_SECTION_LAST_VISIBLE_DATE = "2026-12-09";

function isCharitySectionStillVisible() {
  const dateParts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Bogota",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const getPart = (type: Intl.DateTimeFormatPartTypes) =>
    dateParts.find((part) => part.type === type)?.value ?? "";
  const todayInColombia = `${getPart("year")}-${getPart("month")}-${getPart("day")}`;

  return todayInColombia <= CHARITY_SECTION_LAST_VISIBLE_DATE;
}

export default function App() {
  const [showCharitySection, setShowCharitySection] = useState(false);

  useEffect(() => {
    const updateVisibility = () =>
      setShowCharitySection(isCharitySectionStillVisible());
    updateVisibility();
    const intervalId = window.setInterval(updateVisibility, 60_000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <LanguageProvider>
      <LanguageSelector />
      <Hero />
      <SectionDivider />
      <About />
      <SectionDivider />
      <CurrentChallenge />
      {showCharitySection && (
        <>
          <SectionDivider />
          <Suspense fallback={null}>
            <CharityStream />
          </Suspense>
          <SectionDivider />
        </>
      )}
      <Shop />
      <SectionDivider />
      <OtherContentV2 games={otherContentData} />
      <SectionDivider />
      <Footer />
    </LanguageProvider>
  );
}
