import About from "./About";
import Career from "./Career";
import Contact from "./Contact";
import Landing from "./Landing";
import Navbar from "./Navbar";
import Research from "./Research";
import RankExplainer from "./RankExplainer";
import Work from "./Work";
import TechStack from "./TechStack";

const MainContainer = () => {
  return (
    <div className="container-main">
      <Navbar />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <div className="container-main">
            <Landing />
            <About />
            <Career />
            <Work />
            <TechStack />
            <Research />
            <RankExplainer />
            <Contact />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContainer;
