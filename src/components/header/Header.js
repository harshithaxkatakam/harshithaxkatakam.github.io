import React, {useContext, useState} from "react";
import Headroom from "react-headroom";
import "./Header.scss";
import ToggleSwitch from "../ToggleSwitch/ToggleSwitch";
import StyleContext from "../../contexts/StyleContext";
import {
  greeting,
  workExperiences,
  skillsSection,
  bigProjects,
  blogSection,
  talkSection,
  achievementSection,
  resumeSection
} from "../../portfolio";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const {isDark} = useContext(StyleContext);
  const viewExperience = workExperiences.display;
  // const viewOpenSource = openSource.display;
  const viewBigProjects = bigProjects.display;
  const viewSkills = skillsSection.display;
  const viewAchievement = achievementSection.display;
  const viewBlog = blogSection.display;
  const viewTalks = talkSection.display;
  const viewResume = resumeSection.display;

  return (
    <Headroom>
      <header className={isDark ? "dark-menu header" : "header"}>
        <a href="/" className="logo">
          <span className="grey-color"> &lt;</span>
          <span className="logo-name">{greeting.username}</span>
          <span className="grey-color">/&gt;</span>
        </a>
        <button className="menu-icon" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} aria-controls="portfolio-menu" onClick={() => setMenuOpen(!menuOpen)}>
          <span className={isDark ? "navicon navicon-dark" : "navicon"}></span>
        </button>
        <ul id="portfolio-menu" className={(isDark ? "dark-menu menu" : "menu") + (menuOpen ? " menu-open" : "")} onClick={event => { if (event.target.closest("a")) setMenuOpen(false); }}>
          {viewSkills && (
            <li>
              <a href="#skills">Skills</a>
            </li>
          )}
          {viewExperience && (
            <li>
              <a href="#experience">Experience</a>
            </li>
          )}
          {/* {viewOpenSource && (
            <li>
              <a href="#opensource">Open Source</a>
            </li>
          )} */}
          {viewBigProjects && (
            <li>
              <a href="#projects">Selected work</a>
            </li>
          )}
          {viewAchievement && (
            <li>
              <a href="#achievements">Credentials</a>
            </li>
          )}
          {viewBlog && (
            <li>
              <a href="#blogs">Blogs</a>
            </li>
          )}
          {viewTalks && (
            <li>
              <a href="#talks">Talks</a>
            </li>
          )}
          {viewResume && (
            <li>
              <a
                href={resumeSection.url}
                download="Harshitha_Katakam_Resume.pdf"
                className="download-link-button"
                aria-label="Download resume"
              >Resume</a>
            </li>
          )}
          <li>
            <a href="#contact">Contact Me</a>
          </li>
          <li>
            <ToggleSwitch />
          </li>
        </ul>
      </header>
    </Headroom>
  );
}
export default Header;
