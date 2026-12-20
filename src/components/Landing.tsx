import { useEffect } from "react";
import "./styles/Landing.css";
import { profile } from "../data/profile";
import { mergedPRs } from "../data/opensource";
import { publications } from "../data/publications";
import { setHeroScroll, setAllTimeline } from "./utils/GsapScroll";
import { initialFX } from "./utils/initialFX";
import SocialIcons from "./SocialIcons";
import FanChart from "./FanChart";
import ForecastEvidence from "./ForecastEvidence";

// Background-removed cutout (transparent WebP) generated from the headshot.
const HERO_PHOTO = "/images/profile.webp";

const Landing = () => {
  useEffect(() => {
    // No loader anymore: reveal the page on mount and wire up scroll.
    const raf = requestAnimationFrame(() => {
      // Imported statically: a lazy chunk added a network round-trip
      // before the page (hidden until main-active) could appear.
      initialFX();
      setHeroScroll();
      setAllTimeline();
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="landing-section" id="landingDiv">
      <div className="landing-container">
        <div className="landing-grid">
          <div className="landing-text">
            <img
              className="landing-photo"
              src={HERO_PHOTO}
              alt={profile.name}
              width={1103}
              height={1379}
              fetchPriority="high"
              decoding="async"
            />
            <h1 className="landing-name">{profile.name}</h1>
            <p className="landing-pitch">
              I build forecasting models that say how sure they are, and the data pipelines
              that keep them honest in production.
            </p>
            <p className="landing-facts">
              {publications.length} publications and preprints. {mergedPRs.length} merged pull requests in open source.
              5+ years shipping ML systems.
            </p>
            <SocialIcons />
          </div>

          <div className="landing-chart">
            <FanChart />
            <ForecastEvidence />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
